class Solution {
    /**
     * @param {number} n
     * @return {number[]}
     */
    countBits(n) {
        let res=[];
        for(let j=0;j<=n;j++){
            let num=0;
            for(let i=0;i<32;i++){
                if((1<<i)&j)num++
            }
            res.push(num);
        }
   
        return res;
    }
}
