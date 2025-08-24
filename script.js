//🚀 DSA DAY 20 Challenge 
let visitors = [120, 80, 100, 90, 150, 110, 70];

function update(visits,k){
    let minSum=Infinity;
    for(i=0; i<=visits.length-k; i++){
        let currentSum=0;
        for(j=i; j<i+k; j++){
            currentSum+=visits[j]
        }
        minSum=Math.min(minSum,currentSum);
    }
    return minSum;
}
console.log(update(visitors,3));