import {By,Key,Builder,Browser} from "selenium-webdriver";
const facility=["Tokyo CURE HealthCare Center","Hongkong CURA Healthcare Center","Seoul CURA Healthcare Center"];
const healthcareProgram=["Medicare","Medicaid","None"];

function getRandomNumber(min,max) {
    return Math.floor(Math.random() * (max - min) + min);
}

//generate rabdom date within 30 days from today
// Generate random date (within next 30 days)
function getRandomFutureDate() {
    const today = new Date();
    const randomDays = Math.floor(Math.random() * 30) + 1;
    const futureDate = new Date(today.getTime() + randomDays * 24 * 60 * 60 * 1000);
    
    const day = String(futureDate.getDate()).padStart(2, '0');
    const month = String(futureDate.getMonth() + 1).padStart(2, '0');
    const year = futureDate.getFullYear();
    
    return `${day}/${month}/${year}`;
}

//generate random comment
function getRandomComment() {
    const comments = ["Looking forward to the appointment, thanks for scheduling","Appointment booked successfully — see you then!","All set for my appointment — can’t wait!"];
    return comments[Math.floor(Math.random() * comments.length)];
}



async function test(){
    const driver = await new Builder().forBrowser(Browser.CHROME).build();
    await driver.manage().window().maximize();
    await driver.get("https://katalon-demo-cura.herokuapp.com/");
    await driver.findElement(By.xpath("//a[@id='btn-make-appointment']")).click();
    await driver.sleep(2000);
    await driver.findElement(By.xpath("//input[contains(@id,'txt-username')]")).sendKeys("John Doe");
    //await driver.findElement(By.xpath("//input [contains(@placeholder,'Username')]")).sendKeys(Key.ENTER);
    await driver.sleep(2000);
    await driver.findElement(By.xpath("//input[contains(@id,'txt-password')]")).sendKeys("ThisIsNotAPassword");
    await driver.sleep(2000);
    await driver.findElement(By.xpath("//button [text()='Login']")).click();
    await driver.sleep(2000);
    //select facility
    const getRandomData= getRandomNumber(0,3);
  await driver.findElement(By.xpath(`//select/option[text()='${facility[getRandomData]}']`)).click();
  await driver.sleep(2000);

   await driver.findElement(By.xpath("//input[@id='chk_hospotal_readmission']")).click();
    //await driver.sleep(2000);
//select helathcare program
const randomProgramIndex=getRandomNumber(0,3);
await driver.findElement(By.xpath(`//input[@value='${healthcareProgram[randomProgramIndex]}']`)).click();
// Enter Visit Date
        const visitDate = getRandomFutureDate();
        const dateInput = await driver.findElement(By.xpath("//input[@id='txt_visit_date']"));
        await dateInput.clear();
        await dateInput.sendKeys(visitDate);
        await driver.sleep(1000);
        console.log(`Visit Date: ${visitDate}`);
         await driver.sleep(1000);
//enter comment
const comment=getRandomComment();
await driver.findElement(By.xpath("//textarea[@id='txt_comment']")).sendKeys(comment);
  await driver.sleep(2000);
  //book appointment
  await driver.findElement(By.xpath("//button[@id='btn-book-appointment']")).click();

    await driver.sleep(3000);
    await driver.quit();
}

test();