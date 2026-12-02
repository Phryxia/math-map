# Karchmer–Wigderson 정리

# 개요

**Karchmer–Wigderson 정리(Karchmer–Wigderson theorem)** 는 불 함수를 계산하는 회로의 최소 깊이가, 그 함수의 값이 $1$ 인 입력과 $0$ 인 입력을 나눠 받은 두 사람이 두 입력이 다른 자리를 찾는 데 주고받아야 하는 비트 수와 같다는 정리다. 함수 $g$ 가 깊이 $10$ 인 회로로는 계산되지 않음을 보이려면 깊이 $10$ 인 회로를 모두 배제해야 하는데, 그런 회로는 너무 많아 하나씩 볼 수 없다.

이 정리를 쓰면 회로 대신 대화를 다룬다. 두 사람이 어떻게 대화하든 $10$ 비트로는 다른 자리를 찾지 못하는 입력 쌍이 있음을 보이면 깊이 하한이 나온다.

# 직관

[불 회로](boolean-circuits.md)의 깊이는 입력에서 출력까지 거치는 게이트 수의 최댓값이다. 세 비트를 받는 다음 함수는 AND 게이트의 출력을 OR 게이트에 넣는 깊이 $2$ 의 회로로 계산된다.

$$
g(x)=(x_1\wedge x_2)\vee x_3
$$

Alice 는 $g(x)=1$ 인 $x=(1,1,0)$ 을, Bob 은 $g(y)=0$ 인 $y=(1,0,0)$ 을 받는다. 함숫값이 다르므로 $x$ 와 $y$ 는 어느 자리에서 다르다. 두 사람은 각자 자기 입력만 보고 비트를 하나씩 보내 그 자리를 찾는다.

출력 게이트는 OR 이다. $x$ 에서 OR 의 출력이 $1$ 이므로 OR 의 두 입력 가운데 하나는 $1$ 이고, $y$ 에서는 둘 다 $0$ 이다. Alice 는 $x$ 에서 $1$ 인 쪽이 AND 게이트라고 1 비트로 알린다. 이제 두 사람은 AND 게이트의 값이 $x$ 에서 $1$, $y$ 에서 $0$ 임을 안다.

AND 게이트의 값이 $y$ 에서 $0$ 이므로 그 입력 $y_1,y_2$ 가운데 하나는 $0$ 이고, $x$ 에서는 둘 다 $1$ 이다. Bob 은 $y_2=0$ 이라고 1 비트로 알린다. 두 사람은 2 비트로 $x_2=1\ne 0=y_2$ 인 자리 $2$ 를 찾았다.

대화는 출력에서 입력 쪽으로 회로를 한 층씩 내려가고 층마다 1 비트를 쓴다. 그래서 깊이 $d$ 인 회로가 있으면 $d$ 비트의 대화가 있다. 거꾸로 $d$ 비트의 대화가 있으면 깊이 $d$ 인 회로도 만들어진다.

# 정의

## De Morgan 회로

**De Morgan 회로(De Morgan circuit)** 는 입력이 둘인 AND, OR 게이트만 쓰고 입력 정점에 변수 $x_i$ 와 그 부정 $\neg x_i$ 를 두는 불 회로다. 깊이는 입력에서 출력까지의 경로가 지나는 AND, OR 게이트 수의 최댓값이다. $g:\lbrace 0,1\rbrace^n\to\lbrace 0,1\rbrace$ 를 계산하는 De Morgan 회로의 최소 깊이를 $\mathrm{depth}(g)$ 로 쓴다.

직관 절의 $g$ 는 $\mathrm{depth}(g)=2$ 다. 깊이 $1$ 인 회로는 게이트 하나에 변수 둘을 넣은 것이라 변수 셋에 모두 의존하는 $g$ 를 계산하지 못한다.

각 게이트가 출력 하나를 한 곳에만 넣는 De Morgan 회로, 곧 그래프가 나무인 것을 **De Morgan 공식(De Morgan formula)** 이라 한다. 공식의 **크기** 는 잎의 수이고, $g$ 를 계산하는 공식의 최소 크기를 $L(g)$ 로 쓴다. 직관 절의 회로는 잎이 $x_1,x_2,x_3$ 셋인 공식이고 $L(g)=3$ 이다.

## KW 관계

$X=g^{-1}(1)$, $Y=g^{-1}(0)$ 으로 둔다. $g$ 의 **KW 관계(Karchmer–Wigderson relation)** 는 다음 집합이다.

$$
\mathrm{KW}\_g=\lbrace (x,y,i)\in X\times Y\times\lbrace 1,\dots,n\rbrace : x_i\ne y_i\rbrace
$$

$x\ne y$ 이므로 모든 $(x,y)\in X\times Y$ 에 대해 $(x,y,i)\in\mathrm{KW}\_g$ 인 $i$ 가 있다. [통신 복잡도](communication-complexity.md)의 규칙이 이 관계를 푼다는 것은 Alice 가 $x\in X$, Bob 이 $y\in Y$ 를 받을 때 규칙이 닿는 잎에 붙은 $i$ 가 항상 $(x,y,i)\in\mathrm{KW}\_g$ 를 만족한다는 뜻이다. 이런 규칙의 최소 비용을 $D(\mathrm{KW}\_g)$ 로 쓴다. 직관 절의 대화는 비용 $2$ 인 규칙의 한 갈래다.

## 단조 KW 관계

$g$ 가 단조, 곧 $x\le y$ 가 성분마다 성립할 때 $g(x)\le g(y)$ 이면 **단조 KW 관계(monotone Karchmer–Wigderson relation)** 를 다음으로 정의한다.

$$
\mathrm{mKW}\_g=\lbrace (x,y,i)\in X\times Y\times\lbrace 1,\dots,n\rbrace : x_i=1,\thinspace y_i=0\rbrace
$$

$x_i=1$, $y_i=0$ 인 $i$ 가 없으면 $x\le y$ 이고 $g(x)\le g(y)$ 라서 $g(x)=1$, $g(y)=0$ 에 어긋나므로 그런 $i$ 가 있다. 직관 절의 $g$ 는 단조이고 찾은 자리 $2$ 는 $x_2=1$, $y_2=0$ 을 만족한다. [단조 회로](monotone-circuits.md)의 최소 깊이를 $\mathrm{depth}^+(g)$ 로 쓴다.

# 성질

## Karchmer–Wigderson 정리

모든 불 함수 $g$ 에 대해 다음이 성립한다[^1].

$$
\mathrm{depth}(g)=D(\mathrm{KW}\_g)
$$

$\mathrm{depth}(g)\ge D(\mathrm{KW}\_g)$ 는 직관 절의 대화로 증명된다. OR 게이트에서는 Alice 가 $x$ 에서 값이 $1$ 인 입력을, AND 게이트에서는 Bob 이 $y$ 에서 값이 $0$ 인 입력을 알린다. 게이트의 값이 $x$ 에서 $1$, $y$ 에서 $0$ 이라는 사실이 한 층 아래로 유지되고, 잎 $x_i$ 나 $\neg x_i$ 에 닿으면 그 값이 $x$ 와 $y$ 에서 다르므로 $x_i\ne y_i$ 다.

$\mathrm{depth}(g)\le D(\mathrm{KW}\_g)$ 는 더 강한 주장을 비용 $d$ 에 대한 귀납법으로 증명한다. 주장은 $A\subseteq X$, $B\subseteq Y$ 에서 비용 $d$ 로 관계를 푸는 규칙이 있으면 $A$ 에서 $1$, $B$ 에서 $0$ 인 깊이 $d$ 의 공식이 있다는 것이다. $d=0$ 이면 잎의 $i$ 가 모든 $x\in A$, $y\in B$ 에서 $x_i\ne y_i$ 를 만족하므로 $x_i$ 가 $A$ 위에서, $y_i$ 가 $B$ 위에서 각각 상수이고, $x_i$ 나 $\neg x_i$ 가 그 공식이다. 첫 비트를 Alice 가 보내면 $A=A_0\cup A_1$ 로 갈리고 두 조각의 공식 $f_0,f_1$ 에 대해 $f_0\vee f_1$ 이, Bob 이 보내면 $B=B_0\cup B_1$ 로 갈리고 $f_0\wedge f_1$ 이 그 공식이다.

## 공식 크기와 잎의 수

위 두 변환은 공식의 잎과 규칙 나무의 잎을 하나씩 대응시킨다. 그래서 $L(g)$ 는 $\mathrm{KW}\_g$ 를 푸는 규칙 나무의 잎 수의 최솟값과 같다.

크기 $L$ 인 공식은 깊이 $O(\log L)$ 인 공식으로 바뀌고, 이것이 Spira 정리(Spira's theorem)다[^2]. 그래서 $\mathrm{depth}(g)$ 와 $\log L(g)$ 는 상수배 안에서 같다.

## 단조판

단조 함수 $g$ 에 대해 다음이 성립한다[^1].

$$
\mathrm{depth}^+(g)=D(\mathrm{mKW}\_g)
$$

증명은 앞의 것과 같다. 단조 회로의 잎은 변수 $x_i$ 뿐이므로 대화가 닿는 잎에서 $x_i=1$, $y_i=0$ 이다. 거꾸로 규칙의 잎에서 $x_i=1$, $y_i=0$ 이 $A\times B$ 전체에서 성립하면 그 잎의 공식을 $x_i$ 로 두어 부정 없는 공식을 얻는다.

## 연결성과 매칭의 단조 깊이

정점 $n$ 개인 그래프의 변마다 비트 하나를 두고, 두 정점 $s,t$ 가 경로로 이어지는지 판정하는 함수 $\mathrm{STCON}$ (s–t connectivity) 은 단조다. 길이 $2^k$ 이하의 경로를 중간 정점 $w$ 에서 둘로 자르는 OR 과 AND 를 $k=\log_2 n$ 번 쌓으면 $\mathrm{depth}^+(\mathrm{STCON})=O(\log^2 n)$ 이다.

$\mathrm{mKW}\_{\mathrm{STCON}}$ 를 Alice 가 $s$ 에서 $t$ 로 가는 경로 하나만 받고, Bob 이 정점을 $s$ 쪽과 $t$ 쪽으로 나눈 분할에서 같은 쪽끼리의 변을 모두 받는 입력으로 좁히면, 두 사람은 경로에서 분할을 가로지르는 변을 찾아야 한다. M. Karchmer 와 A. Wigderson 은 이 게임에 $\Omega(\log^2 n)$ 비트가 필요함을 보여 $\mathrm{depth}^+(\mathrm{STCON})=\Theta(\log^2 n)$ 을 증명했다[^1].

R. Raz 와 A. Wigderson 은 그래프에 완전 [매칭](matchings.md)이 있는지 판정하는 단조 회로가 깊이 $\Omega(n)$ 을 요구함을 같은 방법으로 증명했다[^3]. $\mathrm{mKW}$ 게임을 무작위 규칙의 서로소 판정 하한 $\Omega(n)$ 으로 환원한다.

## Karchmer–Raz–Wigderson 추측

$f:\lbrace 0,1\rbrace^m\to\lbrace 0,1\rbrace$ 와 $g:\lbrace 0,1\rbrace^n\to\lbrace 0,1\rbrace$ 의 합성 $f\diamond g$ 는 $mn$ 비트를 받아 다음 값을 낸다.

$$
(f\diamond g)(x^1,\dots,x^m)=f\big(g(x^1),\dots,g(x^m)\big)
$$

$f$ 의 회로의 입력마다 $g$ 의 회로를 넣으면 $\mathrm{depth}(f\diamond g)\le\mathrm{depth}(f)+\mathrm{depth}(g)$ 다. **Karchmer–Raz–Wigderson 추측(Karchmer–Raz–Wigderson conjecture)** 은 이 부등식이 거의 등식이라는 추측이다. KW 관계로는 $f\diamond g$ 의 게임이 $f$ 의 게임과 $g$ 의 게임을 차례로 푸는 것보다 싸지 않다는 진술이 된다. 이 추측이 성립하면 $\mathrm P\not\subseteq\mathrm{NC}^1$ 이 나온다[^4].

# 활용

- [NC 계층](nc-hierarchy.md)(Nick's class)의 NC¹. 깊이 $O(\log n)$ 인 회로 족으로 계산되는 함수 족은 KW 관계의 통신 비용이 $O(\log n)$ 인 함수 족과 같다. 그래서 어떤 함수 족이 비균일 NC¹ 밖에 있음을 보이는 일은 KW 관계의 통신 하한 $\omega(\log n)$ 을 보이는 일과 같다.
- [단조 회로](monotone-circuits.md)의 깊이 하한. 성질 절의 연결성 하한 $\Omega(\log^2 n)$ 과 완전 매칭 하한 $\Omega(n)$ 이 단조 KW 게임의 통신 하한으로 증명되었다.
- 공식 크기 하한. $n$ 비트 패리티를 계산하는 De Morgan 공식의 잎이 $n^2$ 개 이상이라는 [Khrapchenko 하한](khrapchenko-bound.md)은 KW 규칙 나무의 잎 수 하한으로 증명된다[^5].

[^1]: M. Karchmer, A. Wigderson, "Monotone circuits for connectivity require super-logarithmic depth", SIAM Journal on Discrete Mathematics 3 (1990), 255–265.
[^2]: P. M. Spira, "On time-hardware complexity tradeoffs for Boolean functions", Proceedings of the 4th Hawaii International Symposium on System Sciences (1971), 525–527.
[^3]: R. Raz, A. Wigderson, "Monotone circuits for matching require linear depth", Journal of the ACM 39 (1992), 736–744.
[^4]: M. Karchmer, R. Raz, A. Wigderson, "Super-logarithmic depth lower bounds via the direct sum in communication complexity", Computational Complexity 5 (1995), 191–204.
[^5]: V. M. Khrapchenko, "Complexity of the realization of a linear function in the class of Π-circuits", Mathematical Notes of the Academy of Sciences of the USSR 9 (1971), 21–23.

# 연관 문서

## 선수지식

- [통신 복잡도](communication-complexity.md)

## 더 알아보기

- [Khrapchenko 하한](khrapchenko-bound.md)

#complexity #computation #combinatorics
