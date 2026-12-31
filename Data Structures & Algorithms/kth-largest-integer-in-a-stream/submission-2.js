class KthLargest {
    /**
     * @param {number} k
     * @param {number[]} nums
     */
    constructor(k, nums) {
        this.nums=nums.sort((a,b)=>a-b);
        this.k=k
    }

    /**
     * @param {number} val
     * @return {number}
     */
    add(val) {
       let indx=this.nums.length;
       for(let i=0;i<this.nums.length;i++){
            if(this.nums[i]>val){
                indx=i;
                break;
            }
       }
      
       this.nums.splice(indx,0,val)
        return this.nums[this.nums.length-this.k]
    }
}
