import { Live } from './core.js';
import { registerVolumeBoards } from './atlas_board_helper.js';
import { mountBoard } from './atlas/engine/board.js';
import boardCSS from './atlas/engine/board.css';
import { BOARDS } from './atlas/physics/boards/vol2.js';

registerVolumeBoards(Live, 'atlas_board_v2', BOARDS, {
  mountBoard,
  subject: 'physics',
  cssText: boardCSS,
});
