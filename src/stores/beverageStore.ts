import { defineStore } from "pinia";
import tempretures from "../data/tempretures.json";
import syrups from "../data/syrups.json";
import creams from "../data/creamers.json";
import bases from "../data/bases.json";
import { BeverageType } from "../types/beverage";

export const useBeverageStore = defineStore("BeverageStore", {
  state: () => ({
    temps: tempretures,
    currentTemp: tempretures[0],
    syrups: syrups,
    currentSyrup: syrups[0],
    creamers: creams,
    currentCream: creams[0],
    bases: bases,
    currentBase: bases[0],

    drinkName: "",
    drinks: [] as BeverageType[]
  }),

  actions: {
    makeBeverage(drinkName: string) {

      const newId = `drink${this.drinks.length + 1}`;

      const newBeverage: BeverageType = {
        id: newId,
        name: drinkName,
        temp: this.currentTemp,
        base: this.currentBase,
        syrup: this.currentSyrup,
        creamer: this.currentCream
      };
      
      this.drinks.push(newBeverage)

    },
    showBeverage(drinkId: string) {

      const updatedDrink = this.drinks.find(drink => drink.id === drinkId)

      if (updatedDrink) {
      this.currentBase = updatedDrink.base;
      this.currentCream = updatedDrink.creamer;
      this.currentSyrup = updatedDrink.syrup;
      this.currentTemp = updatedDrink.temp; 
      }
    },
  },
  persist: true,
});
