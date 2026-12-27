const {expect} = require('chai')
const composeId = require('./composeId')

describe('composeId', function(){
    it('must keep the existing Redis key format for an id and property', function(){
        expect(composeId('abc', 'def')).to.equal('3abc3def')
    })

    it('must distinguish a single part from a pair with an empty property', function(){
        expect(composeId('abc')).not.to.equal(composeId('def'))
        expect(composeId('abc')).not.to.equal(composeId('abc', ''))
    })

    it('must include every part in order', function(){
        expect(composeId('a', 'b', 'c')).not.to.equal(composeId('a', 'b'))
        expect(composeId('a', 'b', 'c', 'd')).not.to.equal(composeId('a', 'b', 'c', 'e'))
        expect(composeId('a', 'b', 'c', 'd')).not.to.equal(composeId('a', 'b', 'd', 'c'))
    })

    it('must preserve boundaries when parts start with digits', function(){
        expect(composeId('0', 'aaaaaaaa1b', 'c')).not.to.equal(composeId('10aaaaaaaa', 'b', 'c'))
    })
})
