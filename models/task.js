const path = require('path');
const fs = require("fs");
const rootDir = require("../utils/pathUtils");
const taskDataPath = path.join(rootDir, "data","tasks.json");

module.exports = class Task{
  constructor(title){
    this.title = title;
  }

  save(){
    Task.fetchAll((tasks)=>{
      tasks.push(this);

      fs.writeFile(taskDataPath, JSON.stringify(tasks, null, 2),(err)=>{
        if(err){
          console.log("Error saving task:", err);
        }
      });
    });
  }

  static fetchAll(callback){
    fs.readFile(taskDataPath,(err, fileContent)=>{
      if(err){
        callback([]);
      }
      else{
        callback(JSON.parse(fileContent));
      }
    })
  }

}