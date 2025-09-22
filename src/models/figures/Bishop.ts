import type { Cell } from "../Cell";
import { Colors } from "../Colors";
import { Figure, FigureNames } from "./Figure";
import blackLogo from "../../assets/black-bishop.png"
import whiteLogo from "../../assets/white-bishop.png"


export class Bishop extends Figure {


    constructor(color: Colors, cell: Cell) {
        super(color,cell)
        this.logo = color === Colors.BLACK ? blackLogo : whiteLogo
        this.name = FigureNames.BISHOP
    }

    canMove(target: Cell): boolean {
        if(!super.canMove(target)) {
            return false
        }
        if(this.cell.isEmptyDiagonal(target)) {
            return true
        }
        return false
    }

    moveFigure(cell: Cell): void {
        super.moveFigure(cell)
        for (let i = 0; i < this.cell.board.cells.length; i++) {
            const row = this.cell.board.cells[i]
            for (let j =0; j < row.length; j++){
                const target = row[j]
                if(cell.isEmptyDiagonal(target)) {
                    if(target.figure?.name === FigureNames.KING) {
                        this.cell.board.isShah = true
                        console.log(this.cell.board.isShah)
                    }
                }
            }
        }
    }
}