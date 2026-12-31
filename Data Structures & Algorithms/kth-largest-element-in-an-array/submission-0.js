class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number}
     */
    findKthLargest(nums, k) {
        let arr=[];
        for(let i=0;i<nums.length;i++){
            if(arr.length ==0){
                 arr.push(nums[i]);
                 continue;
            }
            let l=0;
            let r=arr.length;
            while(l<r){
                let mid = Math.trunc((l+r)/2);
                if(arr[mid]>nums[i]){
                    r=mid
                }else{
                    l=mid+1;
                }
            }
            arr.splice(l,0,nums[i])
        }
        return arr[arr.length-k]
    }
}
