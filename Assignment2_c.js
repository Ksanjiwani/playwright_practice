//Assignment2_c:- I have an array of test statuses: ['PASS', 'FAIL', 'PASS', 'SKIP', 'FAIL']. Write a function to return ONLY the 'FAIL' ones."

console.log("Test Statuses");
let testStatuses = ['PASS', 'FAIL', 'PASS', 'SKIP', 'FAIL'];


function checkStatus(testStatuses)
{
    return testStatuses.filter(statuses => statuses === 'FAIL');

}

console.log(checkStatus(testStatuses));

