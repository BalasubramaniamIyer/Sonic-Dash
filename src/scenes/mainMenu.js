import k from "../kaplayCtx";
import { makeSonic } from "../entities/sonic";

export default function mainMenu() {
    if (!k.getData("best-score")) k.setData("best-score", 0);
    k.onButtonPress("jump", () => k.go("game"));

    const bgPieceWidth = 1920;
    const bgPieces = [
        k.add([k.sprite("chemical-bg"), k.pos(0,0), k.scale(2), k.opacity(0.8)]),
        k.add([k.sprite("chemical-bg"), k.pos(bgPieceWidth,0), k.scale(2), k.opacity(0.8)]),

    ];

    const plateformWidth = 1280;
    const plateforms = [
        k.add([k.sprite("plateforms"), k.pos(0, 450), k.scale(4)]),
        k.add([k.sprite("plateforms"), k.pos(plateformWidth * 4, 450), k.scale(4)]),
    ];

    k.add([
        k.text("SONIC DASH", {font: "mania", size: 96 }), 
        k.pos(k.center().x, 200),
        k.anchor("center"),
    ])

    k.add([
        k.text("Press Space/Click/Touch to Play", {font: "mania", size: 32 }), 
        k.pos(k.center().x, k.center().y -200),
        k.anchor("center"),
    ])

    makeSonic(k.vec2(200, 745));

    k.onUpdate(() => {
        if (bgPieces[1].pos.x < 0) {
            bgPieces[0].moveTo(bgPieces[1].pos.x + bgPieceWidth * 2, 0);
            bgPieces.push(bgPieces.shift());
        }

        bgPieces[0].move(-100, 0);
        bgPieces[1].moveTo(bgPieces[0].pos.x + bgPieceWidth * 2, 0);
    });

    k.onUpdate(() => {
    if (plateforms[1].pos.x < 0) {
        plateforms[0].moveTo(plateforms[1].pos.x + plateforms[1].width * 4, 450),
        plateforms.push(plateforms.shift());
    }

    plateforms[0].move(-4000, 0);
    plateforms[1].moveTo(plateforms[0].pos.x + plateforms[1].width * 4, 450);
    });


}