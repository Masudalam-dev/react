export default function today() {
    const today = new Date();

    return today.toDateString();
}

// simply new Date() is a object so we need toDateString() to convert it into string 


