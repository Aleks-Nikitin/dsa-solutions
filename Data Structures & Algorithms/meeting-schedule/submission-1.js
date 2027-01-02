/**
 * Definition of Interval:
 * class Interval {
 *   constructor(start, end) {
 *     this.start = start;
 *     this.end = end;
 *   }
 * }
 */

class Solution {
    /**
     * @param {Interval[]} intervals
     * @return {boolean}
     */
    canAttendMeetings(intervals) {
        let time = new Set();
        for(let {start,end} of intervals){
             for(let i=start; i<end;i++){
                if(time.has(i)) return false;
                time.add(i)
             }
        }
        return true
    }
}
