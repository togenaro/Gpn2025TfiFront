import users from '../../../data/users.json';

export const login = async (username, password) => {

    await new Promise(resolve => setTimeout(resolve, 500));

    console.log("Intento de login:", { username, password });
    console.log("Usuarios disponibles:", users);

    const user = users.find(u => u.username === username && u.password === password);

    if (user) {
        localStorage.setItem('user', JSON.stringify(user));
        return user;
    } else {
        throw new Error("Credenciales inválidas");
    }
};

export const logout = () => {
    localStorage.removeItem('user');
};

export const getCurrentUser = () => {
    return JSON.parse(localStorage.getItem('user'));
};
