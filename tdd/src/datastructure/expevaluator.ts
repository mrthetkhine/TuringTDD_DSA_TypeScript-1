import toPostfix, {isOperator} from "./toPostfix";
import Stack from "./Stack";
type VariableMap={
    [index:string]:number,
}
let variables:VariableMap ={
    "A":1,
    "B":2,
    "C":3,
    "D":4,
    "E":5,
}
export default function expEvaluator(infix: string) {
    let postfix = toPostfix(infix);
    console.log('Done postfix', postfix);
    let stack = new Stack<number>();

    for(let i=0;i<postfix.length;i++){
        let ch = postfix.charAt(i);
        console.log(ch);
        if(isOperator(ch)){
            let op2 = stack.pop();
            let op1 = stack.pop();

            switch(ch)
            {
                case '+':
                    stack.push(op1+op2);
                    break;
                case '-':
                    stack.push(op1-op2);
                    break;
                case '*':
                    stack.push(op1*op2);
                    break;
                case '/':
                    stack.push(op1/op2);
                    break;
                default:
                    console.log('Something went wrong');
            }
        }
        else//variable
        {
            stack.push(variables[ch]);
        }

    }

    let result = stack.pop();
    console.log('final step ',result);
    return result;
}