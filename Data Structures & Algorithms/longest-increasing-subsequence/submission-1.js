class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    lengthOfLIS(nums) {
        let dp= new Array(nums.length).fill(1);
        let maxStreak=1;
        for(let i=0;i<nums.length;i++){
            for(let j=0;j<i;j++){
                if(nums[j]<nums[i]){
                    dp[i]=Math.max(dp[i],dp[j]+1);
                }
            }
         
            maxStreak=Math.max(dp[i],maxStreak);
        }
        return maxStreak;
    }
}
