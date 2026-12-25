# Khrapchenko 하한

# 개요

**Khrapchenko 하한(Khrapchenko's bound)** 은 불 함수를 계산하는 De Morgan 공식이 잎을 적어도 몇 개 가져야 하는지를, 값이 다르고 한 비트만 다른 입력 쌍의 수로 정하는 하한이다. $n$ 비트에서 $1$ 의 개수가 홀수인지 판정하는 패리티 함수를 AND, OR 와 변수, 부정만으로 적으면 식이 길어지는데, 얼마나 길어야 하는지는 식을 하나씩 시험해서 알 수 없다.

이 하한은 패리티의 공식이 잎을 $n^2$ 개 이상 가져야 함을 보인다. 증명은 [Karchmer–Wigderson 정리](karchmer-wigderson-theorem.md)의 대화 나무에서 잎마다 맡을 수 있는 이웃 쌍의 수를 센다.

# 직관

두 비트의 패리티 $x_1\oplus x_2$ 는 다음 공식으로 계산되고 잎이 넷이다.

$$
x_1\oplus x_2=(x_1\wedge\neg x_2)\vee(\neg x_1\wedge x_2)
$$

값이 $1$ 인 입력은 $01$, $10$ 이고 값이 $0$ 인 입력은 $00$, $11$ 이다. 값이 $1$ 인 입력과 $0$ 인 입력의 쌍 네 개는 $(01,00)$, $(01,11)$, $(10,00)$, $(10,11)$ 이고 모두 한 비트만 다르다.

공식의 잎 수를 직접 세는 대신 대화로 바꾸어 센다. Karchmer–Wigderson 정리에 따르면, Alice 가 값이 $1$ 인 입력을, Bob 이 값이 $0$ 인 입력을 받아 둘이 다른 자리를 찾는 대화를 공식에서 만들 수 있고, 그 대화 나무의 잎 수는 공식의 잎 수와 같다. 그래서 대화 나무에 잎이 적어도 몇 개 필요한지 세면 공식의 잎 수 하한이 나온다.

대화가 같은 잎에서 끝나는 입력 쌍을 모으면, Alice 의 입력 몇 개와 Bob 의 입력 몇 개를 모든 방법으로 짝지은 집합이 된다. 이런 꼴의 집합 $S\times T$ 를 **직사각형(rectangle)** 이라 한다. 한 잎에서 이웃 쌍 둘이 끝나면 그 직사각형에는 Alice 의 입력 하나와 Bob 의 서로 다른 입력 둘의 쌍, 또는 그 반대가 들어 있다. $01$ 과 $00$ 은 자리 $2$ 에서만, $01$ 과 $11$ 은 자리 $1$ 에서만 다르므로 두 쌍에 함께 맞는 답이 없고, 다른 경우도 같다. 그래서 잎마다 쌍을 하나만 맡고, 잎이 넷 있어야 한다. 위 공식보다 잎이 적은 공식은 없다. 이 세기를 $n$ 비트로 넓히면 잎 수 $n^2$ 이 나온다.

# 정의

## 이웃 쌍

$A,B\subseteq\lbrace 0,1\rbrace^n$ 이 서로소일 때, $x\in A$, $y\in B$ 가 정확히 한 자리에서 다르면 $(x,y)$ 를 **이웃 쌍(adjacent pair)** 이라 하고 그 수를 $E(A,B)$ 로 쓴다. 직관 절에서 $A=\lbrace 01,10\rbrace$, $B=\lbrace 00,11\rbrace$ 이면 $E(A,B)=4$ 다.

## Khrapchenko 측도

직관 절에서 잎 하나가 맡는 이웃 쌍은 많아야 하나였다. 일반적으로는 잎 하나가 이웃 쌍을 여럿 맡을 수 있지만, 그 수는 잎이 맡는 직사각형의 크기로 묶인다. 그래서 이웃 쌍의 총수를 $A,B$ 의 크기와 견주는 다음 값을 쓴다. 불 함수 $g$ 에 대해 $A=g^{-1}(1)$, $B=g^{-1}(0)$ 으로 두고 다음 값을 $g$ 의 **Khrapchenko 측도(Khrapchenko measure)** 라 한다.

$$
K(g)=\frac{E(A,B)^2}{\lvert A\rvert\thinspace\lvert B\rvert}
$$

두 비트의 패리티는 $K=4^2/(2\cdot 2)=4$ 다.

# 성질

## Khrapchenko 정리

$g$ 를 계산하는 De Morgan 공식의 최소 잎 수 $L(g)$ 에 대해 다음이 성립한다[^1].

$$
L(g)\ge K(g)
$$

Karchmer–Wigderson 정리로 잎이 $L$ 개인 공식은 잎이 $L$ 개인 대화 나무가 되고, 대화가 잎 $j$ 에서 끝나는 입력 쌍은 직사각형 $S_j\times T_j$ 를 이루며 이 직사각형들이 $A\times B$ 를 나눈다. 잎 $j$ 의 답이 자리 $i$ 이면 그 직사각형의 이웃 쌍은 자리 $i$ 만 다르므로, $x\in S_j$ 마다 이웃은 $x$ 의 자리 $i$ 를 뒤집은 하나뿐이다. 그래서 그 이웃 쌍의 수 $e_j$ 는 $e_j\le\min(\lvert S_j\rvert,\lvert T_j\rvert)$ 를 만족하고 $e_j^2\le\lvert S_j\rvert\thinspace\lvert T_j\rvert$ 다.

[Cauchy–Schwarz 부등식](cauchy-schwarz.md)으로 다음이 나온다.

$$
E(A,B)^2=\Big(\sum_{j=1}^Le_j\Big)^2\le L\sum_{j=1}^Le_j^2\le L\sum_{j=1}^L\lvert S_j\rvert\thinspace\lvert T_j\rvert=L\thinspace\lvert A\rvert\thinspace\lvert B\rvert
$$

## 패리티의 공식 크기

$n$ 비트 패리티 $\oplus_n$ 은 $\lvert A\rvert=\lvert B\rvert=2^{n-1}$ 이고, 값이 $1$ 인 입력의 $n$ 자리 가운데 어느 것을 뒤집어도 값이 $0$ 이 되므로 $E(A,B)=n2^{n-1}$ 이다. 그래서 $L(\oplus_n)\ge n^2$ 이다[^2].

$n=2^k$ 이면 이 하한에 등호가 성립한다. $n$ 비트를 반씩 나눈 두 패리티 $u,v$ 와 그 부정의 공식에서 $u\oplus v=(u\wedge\neg v)\vee(\neg u\wedge v)$ 로 이으면 잎 수가 단계마다 $4$ 배가 되어 $4^k=n^2$ 이다. 부정의 공식은 [De Morgan 법칙](de-morgan-laws.md)으로 잎 수를 바꾸지 않고 만든다.

## 측도의 상한

이웃 쌍은 $A$ 와 $B$ 의 원소마다 많아야 $n$ 개이므로 $E(A,B)\le n\min(\lvert A\rvert,\lvert B\rvert)$ 이다. $\min(\lvert A\rvert,\lvert B\rvert)^2\le\lvert A\rvert\thinspace\lvert B\rvert$ 이므로 모든 $g$ 에 대해 $K(g)\le n^2$ 이다. 그래서 이 방법만으로는 $n^2$ 보다 큰 공식 크기 하한이 나오지 않는다.

# 활용

- 공식 크기 하한. 패리티 하한 $n^2$ 은 같은 함수의 상한과 맞는다. 이 방법만으로는 $n^2$ 을 넘지 못하므로 더 큰 하한에는 다른 도구가 든다. 변수 일부를 무작위로 고정할 때 공식이 줄어드는 비율을 [공식의 수축 지수](formula-shrinkage.md)라 한다. 이 지수가 $2$ 라는 결과를 쓰면 Andreev 함수(Andreev's function)의 De Morgan 공식 크기가 $n^{3-o(1)}$ 이상임이 증명된다[^3].
- [Karchmer–Wigderson 정리](karchmer-wigderson-theorem.md)의 공식 크기 판본. 대화 나무의 잎 수를, 답이 같은 입력 쌍끼리 묶은 직사각형의 개수로 바꾸어 센다.
- 양자 적대자 측도. 양자 알고리즘이 입력의 비트를 몇 번 읽어야 하는지 하한을 주는 적대자 측도(adversary method)가 있다. 이 측도의 제곱은 공식 크기의 하한이고, Khrapchenko 하한은 그 특수한 경우다[^4].

[^1]: 토론토 대학 강의 노트 2429-L2, https://www.math.utoronto.ca/rossman/2429-L2.pdf
[^2]: V. M. Khrapchenko, "Complexity of the realization of a linear function in the class of Π-circuits", Mathematical Notes of the Academy of Sciences of the USSR 9 (1971), 21–23.
[^3]: J. Håstad, "The shrinkage exponent of de Morgan formulas is 2", SIAM Journal on Computing 27 (1998), 48–64.
[^4]: S. Laplante, T. Lee, M. Szegedy, "The quantum adversary method and classical formula size lower bounds", Computational Complexity 15 (2006), 163–196, arXiv:quant-ph/0501057.

# 연관 문서

## 선수지식

- [Karchmer–Wigderson 정리](karchmer-wigderson-theorem.md)

## 더 알아보기

- [공식의 수축 지수](formula-shrinkage.md)

#complexity #computation #combinatorics
