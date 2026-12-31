class KthLargest {
    /**
     * @param {number} k
     * @param {number[]} nums
     */
    constructor(k, nums) {
        this.nums = nums.sort((a,b)=>b-a).slice(0,k)
        this.k=k
    }

    /*
     * @param {number} val
     * @return {number}
     */
    add(val) {
       if(this.nums.length ==this.k && val<=this.nums[this.nums.length-1]) return this.nums[this.nums.length-1]
       let r=this.nums.length;
       let l=0;
       while(l<r){
        let mid = Math.trunc((l+r)/2);
        if(this.nums[mid]> val) {
            l=mid+1;
        }else{
            r=mid;
        }
       }

      this.nums.splice(l,0,val);
      if(this.nums.length >this.k) this.nums.pop();
    return this.nums[this.nums.length-1]

    }
}
