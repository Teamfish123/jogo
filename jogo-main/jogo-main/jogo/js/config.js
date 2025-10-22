// Configurações do jogo
const GameConfig = {
    // Configurações principais
    TOTAL_FOCOS: 5,
    TEMPO_TOTAL: 60,
    PONTOS_POR_FOCO: 10,
    
    // Cores dos placeholders
    CORES: {
        JOGADOR: 0x3498db,      // Azul
        FOCO_PNEU: 0xe74c3c,    // Vermelho
        FOCO_VASO: 0xd35400,    // Laranja
        FOCO_GARRAFA: 0xc0392b, // Vermelho escuro
        FOCO_CAIXA: 0x8e44ad,   // Roxo
        FOCO_LIXO: 0x7f8c8d,    // Cinza
        CENARIO: 0x27ae60       // Verde
    },
    
    // Tamanhos dos sprites
    TAMANHOS: {
        JOGADOR: { width: 40, height: 60 },
        FOCO_PNEU: { width: 50, height: 30 },
        FOCO_VASO: { width: 40, height: 45 },
        FOCO_GARRAFA: { width: 25, height: 60 },
        FOCO_CAIXA: { width: 60, height: 50 },
        FOCO_LIXO: { width: 55, height: 40 }
    },
    
    // Mensagens educativas
    MENSAGENS: {
        PNEU: '✅ Pneus devem ser guardados em locais cobertos!',
        VASO: '✅ Vasos de planta precisam ter a água trocada semanalmente!',
        GARRAFA: '✅ Garrafas PET devem ser guardadas de boca para baixo!',
        CAIXA: '✅ Caixas d\'água devem sempre estar tampadas!',
        LIXO: '✅ O lixo deve ser descartado em sacos fechados!'
    }
};

// Funções globais
function restartGame() {
    if (window.game && window.game.scene.keys.GameScene) {
        window.game.scene.keys.GameScene.scene.restart();
    }
}

function showInfo() {
    alert("Missão Contra a Dengue\n\nJogo educativo para conscientizar sobre os perigos da dengue e como prevenir a proliferação do mosquito Aedes Aegypti.\n\nCombata a dengue: elimine água parada!");
}