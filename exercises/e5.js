/**
 * VALUES AND PROMISES
 * Please, make sure to read the "04 Values-and-promises.md" file form exercise-info folder
 * @task
 * Declare a function `attachTitle` which prepends `'DR. '` to its first argument and returns the result.
 * Create a fulfilled promise with a value of `'MANHATTAN'`.
 * Build a promise chain off the promise we just constructed that first calls `attachTitle` then calls `console.log`.
 * If your program runs successfully, it should print out and return “DR. MANHATTAN” which is extremely exciting.
 * Example: export const attachTitle = (arg) => {<Your_code>}
 *          export const Promise 
*/

export const attachTitle = (name) => {
  return 'DR. ' + name;
}

export const getPromise = () => {
  return Promise.resolve('MANHATTAN')
    .then((res) => attachTitle(res))
    .then((data) => {
      console.log(data);
    });
} 



// === TEST YOURSELF ===
// Once you're finished run the test with "npm run test-5"
// If the test has all tests passed, switch to the next exercise file
// If any of the tests fails, refactor the code and run the test command after you've fixed the function