import test from "node:test";
import assert from "node:assert/strict";
import { filterSimulations, nextPlayback, readoutComparison } from "../src/lib/simulation-workspace.ts";

const labs = [
  {name:"Cardiac Cycle", description:"Blood pressure and valves", subject:"physiology", format:"Guided simulation"},
  {name:"Oxygen binding", description:"Blood oxygen", subject:"nursing", format:"Scientific data lab"},
  {name:"Protein folding", description:"Molecular structure", subject:"biochemistry", format:"3D teaching model"}
];

test("combined topic words match across fields regardless of order or case", () => {
  assert.deepEqual(filterSimulations(labs, {query:"  VALVES cardiac ", subject:"all", format:"all"}), [labs[0]]);
});
test("discipline and format are AND filters; clearing returns all records in registry order", () => {
  assert.deepEqual(filterSimulations(labs, {query:"blood", subject:"nursing", format:"Scientific data lab"}), [labs[1]]);
  assert.deepEqual(filterSimulations(labs, {query:"", subject:"nursing", format:"Guided simulation"}), []);
  assert.deepEqual(filterSimulations(labs, {query:"", subject:"all", format:"all"}), labs);
});
test("play once stops on the final phase while repeat wraps", () => {
  assert.deepEqual(nextPlayback(0, 3, false), {index:1, playing:true});
  assert.deepEqual(nextPlayback(2, 3, false), {index:2, playing:false});
  assert.deepEqual(nextPlayback(2, 3, true), {index:0, playing:true});
  assert.deepEqual(nextPlayback(0, 1, false), {index:0, playing:false});
});
test("phase comparisons preserve original values and represent missing measurements explicitly", () => {
  assert.deepEqual(readoutComparison({Pressure:"80 mmHg", Valve:"Closed"}, {Pressure:"120 mmHg", Volume:"70 mL"}), [
    {label:"Pressure", current:"80 mmHg", reference:"120 mmHg"},
    {label:"Valve", current:"Closed", reference:undefined},
    {label:"Volume", current:undefined, reference:"70 mL"}
  ]);
});
