class Solution {
    /**
     * @param {number[][]} points
     * @param {number} k
     * @return {number[][]}
     */
    kClosest(points, k) {
        let distances=[] // 2 2.8 4
        for(let i=0;i<points.length;i++){
            let [x,y]=points[i]; 
            let distance = Math.sqrt((x**2)+(y**2));
            if(distances.length ==0) {
                distances.push([x,y])
                continue
            }
            let l=0; 
            let r=distances.length;
            while(l<r){
                let mid = Math.trunc((r+l)/2);
                let [xMid,yMid]=distances[mid]
                let midDist =Math.sqrt((xMid**2)+(yMid**2))
                if(midDist> distance){
                    r=mid;
                }else {
                    l=mid+1;
                }
            }
            distances.splice(l,0,[x,y]);
        }
        let pairs = distances.slice(0,k)
        return pairs

    }
}
