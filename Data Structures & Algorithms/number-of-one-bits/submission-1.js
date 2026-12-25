class Solution {
    /**
     * @param {number} n - a positive integer
     * @return {number}
     */
    hammingWeight(n) {
        let num=0;
        while(Math.pow(2,num) <= n){
            num++;
        }
        num--;
        let counter=0;
        while(n >=0 && num>=0){
            if(n-(Math.pow(2,num)) >=0){
                counter++;
                n-=Math.pow(2,num);
            }
            num--;
        }
        return counter;
    }
}
