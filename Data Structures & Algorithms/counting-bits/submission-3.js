class Solution {
    /**
     * @param {number} n
     * @return {number[]}
     */
    countBits(n) {
        let arr=[0];
        for(let i=1;i<=n;i++){
            let num =0;
            for(let j=0;j<32;j++){
                if((1<<j)&i) num++;
            }
            arr.push(num);
        }
        return arr;
    }
}
