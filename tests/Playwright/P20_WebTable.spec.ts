import { test, expect, Locator } from '@playwright/test';

test('Web table', async ({ page }) => {
    await page.goto("https://logicnextgen.com/projects/AutomationTestingPractice/webTables.php");
    await page.waitForTimeout(5000);


const table: Locator = page.locator('#LogicWebsTable1');
                       await expect(table).toBeVisible();


                       const rows: Locator = table.locator("tr");
                       const rowCount: number = await rows.count();    
                       console.log("Number of rows in a table: ", rowCount);
                        expect(rowCount).toBe(8);            


const columns: Locator = rows.locator("th");
const columnCount: number = await columns.count();
console.log("Number of columns/headers: ", columnCount);
expect(columnCount).toBe(6);


const allRowData = await rows.all();
for (let row of allRowData) 
    {
        const cols = await row.locator('td').allInnerTexts();
        console.log(cols.join('\t'));
    }


                        await page.waitForTimeout(5000);




                        //validate the second row value from the table,
    const secondRowCells: Locator = rows.nth(3).locator('td');
    const secondrowtexts: string[] = await secondRowCells.allInnerTexts();
    console.log(secondrowtexts);
    await expect(secondRowCells).toHaveText(['Komu', 'Kapoor', '29', 'Komu@gmail.com', '2000', 'Legal']);

    //particular cell ki value find krna

    const test1 = rows.nth(7);
    const EmpFirstName = await test1.locator('td').nth(4).innerText();
    console.log(EmpFirstName);



    await page.waitForTimeout(3000);
});
   
})