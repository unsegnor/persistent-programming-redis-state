module.exports = function composeId(...parts){
    // Keep existing .VALUE and .TYPE keys readable without a migration.
    if(parts.length === 2){
        const [id, property] = parts
        return `${id.length}${id}${property.length}${property}`
    }

    return JSON.stringify(parts)
}
