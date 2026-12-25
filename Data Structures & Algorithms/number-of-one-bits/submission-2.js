class Solution {
    /**
     * @param {number} n - a positive integer
     * @return {number}
     */
    hammingWeight(n) {
        let num=0;
        for(let i=0;i<32;i++){
            if((1<<i)&n){
                num++;
            }
        }
        return num;
    }
}
