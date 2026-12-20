import Stack from "../../src/Stack";
import expEvaluator from "../../src/datastructure/expevaluator";

let variables ={
    "A":1,
    "B":2,
    "C":3,
    "D":4,
    "E":5,
}
//A*(B+(C-D))

describe("test evaluation", () => {
    test("test evaluation", () => {
        expect(expEvaluator("A*(B+(C-D))")).toEqual(1);
        expect(expEvaluator("B*C-A")).toEqual(5);

    });
})