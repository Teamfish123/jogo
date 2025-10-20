
const GameConfig = {
    TEMPO_TOTAL: 60,
    TOTAL_FOCOS: 10,
    PONTOS_POR_FOCO: 10,
    MENSAGENS: {
        PNEU: "Evite água parada em pneus!",
        VASO: "Limpe pratinhos de plantas regularmente!",
        GARRAFA: "Não deixe garrafas acumulando água!",
        CAIXA: "Caixas abertas podem acumular água!",
        LIXO: "Mantenha o lixo fechado e seco!"
    }
};


class PreloadScene extends Phaser.Scene {
    constructor() {
        super({ key: 'PreloadScene' });
    }

    preload() {
        this.criarTelaCarregamento();
        this.carregarAssets();

        this.load.on('loaderror', (file) => {
            console.log(`❌ Imagem não encontrada: ${file.key}`);
            this.criarPlaceholderParaImagem(file.key);
        });

        this.load.on('complete', () => {
            this.scene.start('GameScene');
        });
    }

    carregarAssets() {
        this.load.image('foco_pneu', 'assets/pneu.png');
        this.load.image('foco_vaso', 'assets/vaso.png');
        this.load.image('foco_garrafa', 'assets/images/focos/garrafa.png');
        this.load.image('foco_caixa', 'assets/images/focos/caixa.png');
        this.load.image('foco_lixo', 'assets/images/focos/lixo.png');
        this.load.image('cenario', 'assets/images/cenarios/quintal.png');
        this.load.audio('click', 'assets/sounds/click.mp3');
        this.load.audio('victory', 'assets/sounds/victory.mp3');
    }

    criarTelaCarregamento() {
        const { width, height } = this.cameras.main;
        this.add.rectangle(width / 2, height / 2, width, height, 0x2c3e50);
        this.add.text(width / 2, height / 2 - 50, 'Missão Contra a Dengue', {
            fontSize: '32px',
            fill: '#ecf0f1'
        }).setOrigin(0.5);

        const barraWidth = 400;
        const barra = this.add.rectangle(width / 2 - barraWidth / 2, height / 2, 0, 20, 0x27ae60).setOrigin(0, 0.5);
        const textoProgresso = this.add.text(width / 2, height / 2 + 30, 'Preparando jogo...', {
            fontSize: '16px',
            fill: '#bdc3c7'
        }).setOrigin(0.5);

        this.load.on('progress', (value) => {
            barra.width = barraWidth * value;
            textoProgresso.setText(`Carregando: ${Math.floor(value * 100)}%`);
        });

        this.load.on('complete', () => {
            textoProgresso.setText('✅ Jogo carregado! Iniciando...');
        });
    }

    criarPlaceholderParaImagem(key) {
        const placeholders = {
            'foco_pneu': { cor: 0xe74c3c, width: 50, height: 30 },
            'foco_vaso': { cor: 0xd35400, width: 40, height: 45 },
            'foco_garrafa': { cor: 0xc0392b, width: 25, height: 60 },
            'foco_caixa': { cor: 0x8e44ad, width: 60, height: 50 },
            'foco_lixo': { cor: 0x7f8c8d, width: 55, height: 40 },
            'cenario': { cor: 0x27ae60, width: 800, height: 600 }
        };
        const config = placeholders[key];
        if (config) {
            const g = this.add.graphics();
            g.fillStyle(config.cor, 1);
            g.fillRect(0, 0, config.width, config.height);
            g.generateTexture(key, config.width, config.height);
            g.destroy();
        }
    }
}

// ===================== CENA PRINCIPAL =====================
class GameScene extends Phaser.Scene {
    constructor() {
        super({ key: 'GameScene' });
    }

    create() {
        this.pontuacao = 0;
        this.tempoRestante = GameConfig.TEMPO_TOTAL;
        this.focosEliminados = 0;
        this.totalFocosGerados = 0;

        this.add.image(400, 300, 'cenario');
        this.criarInterface();
        this.iniciarTimer();

        this.focos = this.add.group();

        // Gera focos ao longo do tempo
        this.spawnTimer = this.time.addEvent({
            delay: 1500,
            callback: this.gerarFocoAleatorio,
            callbackScope: this,
            loop: true
        });
    }

    gerarFocoAleatorio() {
        if (this.totalFocosGerados >= GameConfig.TOTAL_FOCOS) {
            this.spawnTimer.remove();
            return;
        }

        const tipos = ['pneu', 'vaso', 'garrafa', 'caixa', 'lixo'];
        const tipo = Phaser.Utils.Array.GetRandom(tipos);
        const x = Phaser.Math.Between(100, 700);
        const y = Phaser.Math.Between(150, 500);

        const foco = this.add.image(x, y, `foco_${tipo}`).setInteractive({ useHandCursor: true });
        foco.tipo = tipo;

        foco.on('pointerdown', () => this.eliminarFoco(foco));

        this.focos.add(foco);
        this.totalFocosGerados++;

        this.tweens.add({
            targets: foco,
            y: foco.y - 5,
            duration: 800,
            yoyo: true,
            repeat: -1,
            ease: 'Sine.easeInOut'
        });
    }

   eliminarFoco(foco) {
    if (!foco.active) return; 

    foco.disableInteractive(); 
    foco.setAlpha(0); 

   
    if (this.sound.get('click')) this.sound.play('click');


    const particula = this.add.circle(foco.x, foco.y, 20, 0xffffff, 0.8);
    this.tweens.add({
        targets: particula,
        scale: 2,
        alpha: 0,
        duration: 300,
        onComplete: () => particula.destroy()
    });

    foco.destroy(); 

    
    this.focosEliminados++;
    this.pontuacao += GameConfig.PONTOS_POR_FOCO;
    this.atualizarInterface();

    
    this.mostrarMensagem(foco.tipo);

   
    if (this.focosEliminados >= GameConfig.TOTAL_FOCOS) {
        this.vitoria();
    }
}


    mostrarMensagem(tipo) {
        const msg = GameConfig.MENSAGENS[tipo.toUpperCase()] || '';
        if (!msg) return;
        const texto = this.add.text(400, 60, msg, {
            fontSize: '18px',
            fill: '#ffffff',
            backgroundColor: '#27ae60',
            padding: { x: 10, y: 5 }
        }).setOrigin(0.5);
        this.time.delayedCall(2000, () => texto.destroy());
    }

    criarInterface() {
        this.textoPontos = this.add.text(20, 20, `Pontos: 0`, {
            fontSize: '20px',
            fill: '#f1c40f',
            backgroundColor: 'rgba(0,0,0,0.5)',
            padding: { x: 10, y: 5 }
        });
        this.textoFocos = this.add.text(20, 60, `Focos: 0/${GameConfig.TOTAL_FOCOS}`, {
            fontSize: '18px',
            fill: '#ecf0f1',
            backgroundColor: 'rgba(0,0,0,0.5)',
            padding: { x: 10, y: 5 }
        });
        this.textoTempo = this.add.text(700, 20, `Tempo: ${this.tempoRestante}s`, {
            fontSize: '18px',
            fill: '#e74c3c',
            backgroundColor: 'rgba(0,0,0,0.5)',
            padding: { x: 10, y: 5 }
        });
    }

    atualizarInterface() {
        this.textoPontos.setText(`Pontos: ${this.pontuacao}`);
        this.textoFocos.setText(`Focos: ${this.focosEliminados}/${GameConfig.TOTAL_FOCOS}`);
    }

    iniciarTimer() {
        this.timer = this.time.addEvent({
            delay: 1000,
            callback: this.atualizarTimer,
            callbackScope: this,
            loop: true
        });
    }

    atualizarTimer() {
        this.tempoRestante--;
        this.textoTempo.setText(`Tempo: ${this.tempoRestante}s`);
        if (this.tempoRestante <= 0) this.derrota();
    }

    vitoria() {
        this.timer.remove();
        if (this.spawnTimer) this.spawnTimer.remove();
        this.sound.play('victory');
        this.add.rectangle(400, 300, 500, 300, 0x000000, 0.8);
        this.add.text(400, 260, '🎉 PARABÉNS!', { fontSize: '32px', fill: '#27ae60' }).setOrigin(0.5);
        this.add.text(400, 310, `Você eliminou todos os focos!`, { fontSize: '20px', fill: '#fff' }).setOrigin(0.5);
        this.criarBotaoReiniciar();
    }

    derrota() {
        this.timer.remove();
        if (this.spawnTimer) this.spawnTimer.remove();
        this.add.rectangle(400, 300, 500, 300, 0x000000, 0.8);
        this.add.text(400, 260, '⏰ TEMPO ESGOTADO!', { fontSize: '32px', fill: '#e74c3c' }).setOrigin(0.5);
        this.add.text(400, 310, `Focos eliminados: ${this.focosEliminados}/${GameConfig.TOTAL_FOCOS}`, { fontSize: '20px', fill: '#fff' }).setOrigin(0.5);
        this.criarBotaoReiniciar();
    }

    criarBotaoReiniciar() {
        const botao = this.add.text(400, 380, '🔄 Jogar Novamente', {
            fontSize: '24px',
            fill: '#3498db',
            backgroundColor: '#fff',
            padding: { x: 20, y: 10 }
        }).setOrigin(0.5).setInteractive();
        botao.on('pointerdown', () => this.scene.restart());
    }
}


window.onload = function () {
    const config = {
        type: Phaser.AUTO,
        width: 800,
        height: 600,
        parent: 'game-container',
        backgroundColor: '#000000',
        scene: [PreloadScene, GameScene],
        audio: { disableWebAudio: false }
    };
    window.game = new Phaser.Game(config);
};
