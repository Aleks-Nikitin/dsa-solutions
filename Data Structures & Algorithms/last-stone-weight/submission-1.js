class Solution {
    /**
     * @param {number[]} stones
     * @return {number}
     */
    lastStoneWeight(stones) {
        stones.sort((a,b)=>a-b); // [2,2,3,4,6]
        while(stones.length>1){
            let y= stones.pop();
            let x= stones.pop();
            if(x ==y) continue
            if( x<y){
                y=y-x;
            }
            let l=0;
            let r=stones.length;
            while(l<r){
                let mid = Math.trunc((r+l)/2);
                if(stones[mid]> y){
                    r = mid
                }else {
                    l=mid+1
                }
            }
            stones.splice(l,0,y);
        }
        return stones[0] || 0;
     
    }
}
