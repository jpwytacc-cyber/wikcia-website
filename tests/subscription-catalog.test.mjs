import test from 'node:test';
import assert from 'node:assert/strict';
import {subscriptionVisible,studioSubscriptions} from '../src/pages/subscription-catalog.mjs';
test('new subscriptions default hidden',()=>{for(const v of [undefined,false,true,'false','1',''])assert.equal(subscriptionVisible(v),false);assert.equal(subscriptionVisible('true'),true);});
test('shared Wikcia One tier amounts',()=>assert.deepEqual(studioSubscriptions.map(p=>[p.code,p.monthly,p.setup]),[['studio.starter',79,199],['studio.business',149,299],['studio.agency',299,599]]));
