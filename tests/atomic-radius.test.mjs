import {test} from "node:test";
import assert from "node:assert/strict";
import {atomRadius} from "../src/components/viewer/atomic-radius.ts";
test("element-specific radii",()=>{for(const [element,radius] of Object.entries({C:1.7,N:1.55,O:1.52,P:1.8,S:1.8,FE:2}))assert.equal(atomRadius(element,"space"),radius)});
test("normalization and fallback",()=>{assert.equal(atomRadius(" o ","space"),1.52);assert.equal(atomRadius("X","space"),1.7)});
test("compact scale",()=>assert.ok(Math.abs(atomRadius("C","compact")-1.02)<1e-9));
