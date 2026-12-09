export const create = (password: string) => {
    if (!password) {
        throw new Error('Password is required');
    }
    console.log(password);
};
