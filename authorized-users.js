function isAuthorizedUser(users) {
    return function(id) {
        return users.includes(id);
    }
}