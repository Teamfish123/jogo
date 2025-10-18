// Cena de Carregamento
class PreloadScene extends Phaser.Scene {
    constructor() {
        super({ key: 'PreloadScene' });
    }

    // preload() {
    //     // Criar tela de carregamento
    //     this.criarTelaCarregamento();
        
    //     // Criar placeholders para as imagens
    //     this.criarPlaceholders();
        
    //     // Simular carregamento
    //     this.time.delayedCall(1500, () => {
    //         this.scene.start('GameScene');
    //     });
    // }
    
    preload() {
        // Criar tela de carregamento
        this.criarTelaCarregamento();
        
        // ========== CARREGAR SUAS IMAGENS REAIS ==========
        this.carregarImagensReais();
        
        // ========== SE ALGUMA IMAGEM FALTAR, USA PLACEHOLDER ==========
        this.load.on('loaderror', (file) => {
            console.log(`❌ Imagem não encontrada: ${file.key}`);
            this.criarPlaceholderParaImagem(file.key);
        });
        
        // Quando carregamento completar
        this.load.on('complete', () => {
            this.scene.start('GameScene');
        });
        
        // Iniciar carregamento
        this.load.start();
    }
    carregarImagensReais() {
        // ========== PERSONAGENS ==========
        this.load.image('player', 'assets/images/personagens/agente.png');
        
        // ========== FOCOS DE DENGUE ==========
        this.load.image('foco_pneu', 'assets/pneu.png');
        this.load.image('foco_vaso', 'assets/vaso.png');
        this.load.image('foco_garrafa', 'assets/images/focos/garrafa.png');
        this.load.image('foco_caixa', 'assets/images/focos/caixa.png');
        this.load.image('foco_lixo', 'assets/images/focos/lixo.png');
        
        // ========== CENÁRIOS ==========
        this.load.image('cenario', 'assets/images/cenarios/quintal.png');
    }
    
    
    // criarTelaCarregamento() {
    //     const { width, height } = this.cameras.main;
        
    //     // Fundo
    //     this.add.rectangle(width/2, height/2, width, height, 0x2c3e50);
        
    //     // Título
    //     this.add.text(width/2, height/2 - 50, 'Missão Contra a Dengue', {
    //         fontSize: '32px',
    //         fill: '#ecf0f1'
    //     }).setOrigin(0.5);
        
    //     // Barra de carregamento
    //     const barraWidth = 400;
    //     const barra = this.add.rectangle(width/2 - barraWidth/2, height/2, 0, 20, 0x27ae60);
        
    //     // Animação da barra
    //     this.tweens.add({
    //         targets: barra,
    //         width: barraWidth,
    //         duration: 1000,
    //         ease: 'Power2'
    //     });
        
    //     // Texto
    //     this.add.text(width/2, height/2 + 30, 'Carregando...', {
    //         fontSize: '18px',
    //         fill: '#bdc3c7'
    //     }).setOrigin(0.5);
    // }
     criarTelaCarregamento() {
        const { width, height } = this.cameras.main;
        
        // Fundo
        this.add.rectangle(width/2, height/2, width, height, 0x2c3e50);
        
        // Título
        this.add.text(width/2, height/2 - 50, 'Missão Contra a Dengue', {
            fontSize: '32px',
            fill: '#ecf0f1'
        }).setOrigin(0.5);
        
        // Barra de carregamento
        const barraWidth = 400;
        const barraBg = this.add.rectangle(width/2, height/2, barraWidth, 20, 0x34495e);
        const barra = this.add.rectangle(width/2 - barraWidth/2, height/2, 0, 20, 0x27ae60).setOrigin(0, 0.5);
        
        // Texto de progresso
        const textoProgresso = this.add.text(width/2, height/2 + 30, 'Preparando jogo...', {
            fontSize: '16px',
            fill: '#bdc3c7'
        }).setOrigin(0.5);
        
        // Atualizar barra de progresso
        this.load.on('progress', (value) => {
            const progressWidth = barraWidth * value;
            barra.width = progressWidth;
            textoProgresso.setText(`Carregando: ${Math.floor(value * 100)}%`);
        });
        
        this.load.on('complete', () => {
            textoProgresso.setText('✅ Jogo carregado! Iniciando...');
        });
    }

    
    // criarPlaceholders() {
    //     // Criar jogador
    //     this.criarSprite('player', GameConfig.CORES.JOGADOR, GameConfig.TAMANHOS.JOGADOR);
        
    //     // Criar focos
    //     this.criarSprite('foco_pneu', GameConfig.CORES.FOCO_PNEU, GameConfig.TAMANHOS.FOCO_PNEU);
    //     this.criarSprite('foco_vaso', GameConfig.CORES.FOCO_VASO, GameConfig.TAMANHOS.FOCO_VASO);
    //     this.criarSprite('foco_garrafa', GameConfig.CORES.FOCO_GARRAFA, GameConfig.TAMANHOS.FOCO_GARRAFA);
    //     this.criarSprite('foco_caixa', GameConfig.CORES.FOCO_CAIXA, GameConfig.TAMANHOS.FOCO_CAIXA);
    //     this.criarSprite('foco_lixo', GameConfig.CORES.FOCO_LIXO, GameConfig.TAMANHOS.FOCO_LIXO);
        
    //     // Criar cenário
    //     this.criarCenario();
    // }
        criarPlaceholderParaImagem(key) {
        console.log(`🔄 Criando placeholder para: ${key}`);
        
        const placeholders = {
            'player': { cor: 0x3498db, width: 40, height: 60 },
            'foco_pneu': { cor: 0xe74c3c, width: 50, height: 30 },
            'foco_vaso': { cor: 0xd35400, width: 40, height: 45 },
            'foco_garrafa': { cor: 0xc0392b, width: 25, height: 60 },
            'foco_caixa': { cor: 0x8e44ad, width: 60, height: 50 },
            'foco_lixo': { cor: 0x7f8c8d, width: 55, height: 40 },
            'cenario': { cor: 0x27ae60, width: 800, height: 600 }
        };
        
        const config = placeholders[key];
        if (config) {
            this.criarSpritePlaceholder(key, config.cor, config.width, config.height);
        }
    }

    
    // criarSprite(key, color, tamanho) {
    //     const graphics = this.add.graphics();
    //     graphics.fillStyle(color, 1);
    //     graphics.fillRect(0, 0, tamanho.width, tamanho.height);
        
    //     // Borda
    //     graphics.lineStyle(2, 0x000000, 1);
    //     graphics.strokeRect(0, 0, tamanho.width, tamanho.height);
        
    //     graphics.generateTexture(key, tamanho.width, tamanho.height);
    //     graphics.destroy();
    // }
    criarSpritePlaceholder(key, color, width, height) {
        const graphics = this.add.graphics();
        
        // Fundo colorido
        graphics.fillStyle(color, 1);
        graphics.fillRect(0, 0, width, height);
        
        // Borda
        graphics.lineStyle(2, 0x000000, 1);
        graphics.strokeRect(0, 0, width, height);
        
        // Texto identificador (apenas para placeholders)
        if (key !== 'cenario') {
            graphics.fillStyle(0xffffff, 1);
            graphics.fillText(key.replace('foco_', '').toUpperCase(), 5, 15);
        }
        
        graphics.generateTexture(key, width, height);
        graphics.destroy();
        
        console.log(`✅ Placeholder criado: ${key}`);
    }
    
    criarCenario() {
        const graphics = this.add.graphics();
        const width = 800, height = 600;
        
        // Gramado
        graphics.fillStyle(GameConfig.CORES.CENARIO, 1);
        graphics.fillRect(0, 0, width, height);
        
        // Casa
        graphics.fillStyle(0x8B4513, 1);
        graphics.fillRect(100, 100, 200, 150);
        
        // Telhado
        graphics.fillStyle(0xc0392b, 1);
        graphics.beginPath();
        graphics.moveTo(80, 100);
        graphics.lineTo(320, 100);
        graphics.lineTo(200, 50);
        graphics.closePath();
        graphics.fillPath();
        
        // Janelas
        graphics.fillStyle(0x3498db, 1);
        graphics.fillRect(130, 130, 30, 30);
        graphics.fillRect(240, 130, 30, 30);
        
        // Porta
        graphics.fillStyle(0x5d4037, 1);
        graphics.fillRect(180, 180, 40, 70);
        
        // Áreas de foco (transparentes)
        graphics.fillStyle(0x3498db, 0.3);
        graphics.fillRect(400, 200, 80, 40);   // Pneu
        graphics.fillRect(500, 300, 40, 60);   // Vaso
        graphics.fillRect(600, 150, 25, 80);   // Garrafa
        graphics.fillRect(300, 350, 60, 50);   // Caixa
        graphics.fillRect(200, 250, 55, 40);   // Lixo
        
        graphics.generateTexture('cenario', width, height);
        graphics.destroy();
    }
}

// Cena Principal do Jogo
class GameScene extends Phaser.Scene {
    constructor() {
        super({ key: 'GameScene' });
    }

    create() {
        // Inicializar variáveis
        this.pontuacao = 0;
        this.tempoRestante = GameConfig.TEMPO_TOTAL;
        this.focosEliminados = 0;
        
        // Criar elementos do jogo
        this.criarCenario();
        this.criarJogador();
        this.criarFocos();
        this.criarInterface();
        this.iniciarTimer();
    }
    
    criarCenario() {
        this.add.image(400, 300, 'cenario');
    }
    
    criarJogador() {
        this.jogador = this.physics.add.sprite(100, 450, 'player');
        this.jogador.setCollideWorldBounds(true);
        
        // Animação do jogador
        this.tweens.add({
            targets: this.jogador,
            y: this.jogador.y - 5,
            duration: 1000,
            yoyo: true,
            repeat: -1
        });
    }
    
    criarFocos() {
        this.focos = this.physics.add.group();
        
        const posicoesFocos = [
            { x: 400, y: 200, tipo: 'pneu' },
            { x: 500, y: 300, tipo: 'vaso' },
            { x: 600, y: 150, tipo: 'garrafa' },
            { x: 300, y: 350, tipo: 'caixa' },
            { x: 200, y: 250, tipo: 'lixo' }
        ];
        
        posicoesFocos.forEach(pos => {
            const foco = this.focos.create(pos.x, pos.y, `foco_${pos.tipo}`);
            foco.setInteractive();
            foco.tipo = pos.tipo;
            
            // Animação do foco
            this.tweens.add({
                targets: foco,
                scaleX: 1.2,
                scaleY: 1.2,
                duration: 800,
                yoyo: true,
                repeat: -1
            });
            
            // Evento de clique
            foco.on('pointerdown', () => {
                this.eliminarFoco(foco);
            });
        });
    }
    
    eliminarFoco(foco) {
        // Animação de eliminação
        this.tweens.add({
            targets: foco,
            scaleX: 0,
            scaleY: 0,
            alpha: 0,
            duration: 400,
            onComplete: () => {
                foco.destroy();
                this.focosEliminados++;
                this.pontuacao += GameConfig.PONTOS_POR_FOCO;
                this.atualizarInterface();
                this.mostrarMensagem(foco.tipo);
                
                // Verificar vitória
                if (this.focosEliminados >= GameConfig.TOTAL_FOCOS) {
                    this.vitoria();
                }
            }
        });
    }
    
    mostrarMensagem(tipo) {
        const mensagem = this.add.text(400, 100, GameConfig.MENSAGENS[tipo.toUpperCase()], {
            fontSize: '18px',
            fill: '#ffffff',
            backgroundColor: '#27ae60',
            padding: { x: 15, y: 10 }
        }).setOrigin(0.5);
        
        // Remover mensagem após 3 segundos
        this.time.delayedCall(3000, () => {
            mensagem.destroy();
        });
    }
    
    criarInterface() {
        // Placar
        this.textoPontos = this.add.text(20, 20, `Pontos: ${this.pontuacao}`, {
            fontSize: '20px',
            fill: '#f1c40f',
            backgroundColor: 'rgba(0,0,0,0.5)',
            padding: { x: 10, y: 5 }
        });
        
        // Focos eliminados
        this.textoFocos = this.add.text(20, 60, `Focos: ${this.focosEliminados}/${GameConfig.TOTAL_FOCOS}`, {
            fontSize: '18px',
            fill: '#ecf0f1',
            backgroundColor: 'rgba(0,0,0,0.5)',
            padding: { x: 10, y: 5 }
        });
        
        // Timer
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
        
        if (this.tempoRestante <= 0) {
            this.derrota();
        }
    }
    
    vitoria() {
        this.timer.remove();
        
        // Tela de vitória
        this.add.rectangle(400, 300, 500, 300, 0x000000, 0.8);
        
        this.add.text(400, 200, '🎉 Parabéns!', {
            fontSize: '32px',
            fill: '#f1c40f'
        }).setOrigin(0.5);
        
        this.add.text(400, 250, 'Você eliminou todos os focos de dengue!', {
            fontSize: '20px',
            fill: '#ffffff'
        }).setOrigin(0.5);
        
        this.add.text(400, 280, `Pontuação: ${this.pontuacao}`, {
            fontSize: '24px',
            fill: '#27ae60'
        }).setOrigin(0.5);
        
        this.criarBotaoReiniciar();
    }
    
    derrota() {
        this.timer.remove();
        
        // Tela de derrota
        this.add.rectangle(400, 300, 500, 300, 0x000000, 0.8);
        
        this.add.text(400, 200, '⏰ Tempo Esgotado!', {
            fontSize: '32px',
            fill: '#e74c3c'
        }).setOrigin(0.5);
        
        this.add.text(400, 250, `Você eliminou ${this.focosEliminados} de ${GameConfig.TOTAL_FOCOS} focos`, {
            fontSize: '20px',
            fill: '#ffffff'
        }).setOrigin(0.5);
        
        this.add.text(400, 280, `Pontuação: ${this.pontuacao}`, {
            fontSize: '24px',
            fill: '#f1c40f'
        }).setOrigin(0.5);
        
        this.criarBotaoReiniciar();
    }
    
    criarBotaoReiniciar() {
        const botao = this.add.text(400, 350, '🔄 Jogar Novamente', {
            fontSize: '24px',
            fill: '#3498db',
            backgroundColor: '#ffffff',
            padding: { x: 20, y: 10 }
        }).setOrigin(0.5).setInteractive();
        
        botao.on('pointerdown', () => {
            this.scene.restart();
        });
    }
}

// Configuração do Phaser
const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    parent: 'game-container',
    physics: {
        default: 'arcade',
        arcade: {
            gravity: { y: 0 },
            debug: false
        }
    },
    scene: [PreloadScene, GameScene],
    scale: {
        mode: Phaser.Scale.FIT,
        autoCenter: Phaser.Scale.CENTER_BOTH
    }
};

// Iniciar o jogo
window.game = new Phaser.Game(config);