int methodG(char buffer[], int limit) {
    int total = 0;
    for(int i = 0; i < limit; i++) {
        total += buffer[i];
    }
    return total;
}