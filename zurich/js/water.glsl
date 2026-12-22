// Owner: water. wav(p) = wave height at world x,z; waterColor(p) = the colour of the water itself (reflections come on top).
float wav(vec2 p){return n3(vec3(p*.55,uTime*.35))*.6+n3(vec3(p*1.7+uTime*.25,uTime*.6))*.3+n3(vec3(p*5.,uTime))*.1;}
vec3 waterColor(vec2 p){return vec3(.018,.06,.07);}
