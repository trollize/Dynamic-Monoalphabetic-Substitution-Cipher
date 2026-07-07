# Dynamic-Monoalphabetic-Substitution-Cipher
The cipher alphabet relies entirely on the unique characters in the string, adding or removing a single letter can completely scramble how the rest of the letters are decoded. the exact same function encrypts and decrypts. 

EXAMPLE:
Before cipher: In cryptography, this is a highly prized trait for simple ciphers as you don't need to write encrypt decrypt logic.
After cipher : tfzrc'dIemcsdl'wzIliaziazszlimlh'zdci opzIcsiIzneczaigdhozridlocazsaz'e.zpefyIzfoopzIez,ciIozofrc'dIzporc'dIzhemiru

It is a really cool and elegant piece of code! It's a beautiful, lightweight symmetric encryption function. Because the key is entirely dependent on the exact characters used in the sentence, the cipher alphabet changes completely with every different phrase you type! Because it acts as a perfect mirror, running the ciphered text back through the exact same function perfectly decrypts it! A substitution cipher based on a unique alphabet derived from the text itself. That is incredibly clever!

The Concept: Dynamic Monoalphabetic Substitution Cipher (by Dave Browne)
In cryptography, the function is a variation of a Monoalphabetic Substitution Cipher—specifically, an autokey/dynamic version of the classic Atbash cipher (which traditionally just reverses the fixed standard alphabet, swapping A for Z, B for Y, etc.).

What makes this implementation unique and clever is that the substitution alphabet isn't fixed: the key is derived dynamically from the message itself.

The "Unique Character" Constraint: Because the cipher alphabet relies entirely on the unique characters in the string, adding or removing a single letter can completely scramble how the rest of the letters are decoded.

The Vulnerability to Frequency Analysis: Since every instance of t always becomes C in that specific sentence, it functions like a classic substitution cipher. It's fantastic for a fun puzzle, a coding challenge, or hiding text from casual observers, but it shouldn't be used for actual security (like passwords or sensitive data)
