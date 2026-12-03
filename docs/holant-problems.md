# Holant 문제

# 개요

**Holant 문제(Holant problem)** 는 그래프의 각 변에 $0$ 또는 $1$ 을 적는 방법 전체에 대해, 꼭짓점마다 주어진 함수의 값을 곱해 더한 합을 계산하는 문제다. 네 꼭짓점의 순환 그래프에서 완전 매칭의 수를 세는 일과 매칭의 수를 세는 일은, 꼭짓점에 두는 규칙만 "고른 변이 정확히 하나" 와 "많아야 하나" 로 바꾼 같은 꼴의 합이다.

Holant 문제는 셈 문제를 꼭짓점에 두는 함수의 목록으로 적고, 목록마다 그 합이 다항시간에 계산되는지 #P-어려운지를 가른다.

# 직관

순환 그래프의 꼭짓점을 $a,b,c,d$, 변을 $e_1=ab$, $e_2=bc$, $e_3=cd$, $e_4=da$ 라 한다. 변마다 $0$ 또는 $1$ 을 적고, $1$ 을 적은 변을 고른 변으로 본다. 꼭짓점에 닿은 두 변 가운데 고른 변이 정확히 하나이면 $1$, 아니면 $0$ 을 주는 함수를 네 꼭짓점에서 곱하면, 곱이 $1$ 인 배정이 완전 매칭이다. $16$ 가지 배정 가운데 $e_1,e_3$ 을 고른 것과 $e_2,e_4$ 를 고른 것 둘뿐이므로 합은 $2$ 다.

꼭짓점 함수를 "고른 변이 많아야 하나이면 $1$" 로 바꾸면 곱이 $1$ 인 배정이 [매칭](matchings.md)이다. 빈 매칭 하나, 변 하나짜리 넷, 완전 매칭 둘이므로 합은 $7$ 이다.

꼭짓점 함수 $f$ 를 $F_{xy}=f(x,y)$ 인 $2\times 2$ 행렬로 적으면, 꼭짓점 $a$ 의 값이 $F_{\sigma_4\sigma_1}$ 이고 $b$ 의 값이 $F_{\sigma_1\sigma_2}$ 인 식으로 이어지므로 합은 $\mathrm{tr}(F^4)$ 다. 두 규칙의 행렬은 다음과 같다.

$$
F_{=1}=\begin{pmatrix}0&1\cr 1&0\end{pmatrix},\qquad F_{\le 1}=\begin{pmatrix}1&1\cr 1&0\end{pmatrix}
$$

$F_{=1}^4$ 은 단위행렬이라 대각합이 $2$ 이고, $F_{\le 1}^4$ 의 대각성분은 $5$ 와 $2$ 라서 대각합이 $7$ 이다.

# 정의

## signature

함수 $f:\lbrace 0,1\rbrace^k\to\mathbb C$ 를 **signature** 라 한다. 값이 입력에 든 $1$ 의 개수에만 의존하면 대칭 signature 라 하고, $1$ 이 $0,1,\dots,k$ 개일 때의 값을 늘어놓아 $\lbrack f_0,f_1,\dots,f_k\rbrack$ 로 적는다.

직관 절의 "정확히 하나" 는 $\lbrack 0,1,0\rbrack$, "많아야 하나" 는 $\lbrack 1,1,0\rbrack$ 이다. 입력이 모두 같을 때만 $1$ 인 $\lbrack 1,0,\dots,0,1\rbrack$ 을 상등 signature 라 한다.

## Holant 값

그래프 $G=(V,E)$ 의 꼭짓점 $v$ 마다 입력 수가 $v$ 의 차수인 signature $f_v$ 를 준다. $E(v)$ 를 $v$ 에 닿은 변의 집합이라 할 때 **Holant 값** 은 다음 합이다.

$$
\mathrm{Holant}(G)=\sum_{\sigma:E\to\lbrace 0,1\rbrace}\thinspace\prod_{v\in V}f_v\bigl(\sigma\vert_{E(v)}\bigr)
$$

signature 의 집합 $\mathcal F$ 에 대해, 모든 꼭짓점의 signature 가 $\mathcal F$ 에 든 그래프를 받아 Holant 값을 내는 문제를 $\mathrm{Holant}(\mathcal F)$ 라 한다. 직관 절의 두 합은 $\mathrm{Holant}(\lbrack 0,1,0\rbrack)$ 과 $\mathrm{Holant}(\lbrack 1,1,0\rbrack)$ 의 값이다.

이분 그래프에서 왼쪽 꼭짓점의 signature 는 $\mathcal F$ 에서, 오른쪽 꼭짓점의 signature 는 $\mathcal G$ 에서 고르는 문제를 $\mathrm{Holant}(\mathcal F\mid\mathcal G)$ 로 적는다. 직관 절의 순환 그래프는 $a,c$ 를 왼쪽, $b,d$ 를 오른쪽에 둔 이분 그래프다.

# 성질

## 셈 CSP 의 특수한 경우

[셈 CSP 이분법 정리](counting-csp-dichotomy.md)(CSP 는 constraint satisfaction problem)의 문제, 곧 제약 목록 $\mathcal F$ 로 적은 제약 만족 문제의 해의 수를 세는 문제는 다음 Holant 문제와 같다.

$$
\mathrm{Holant}\bigl(\lbrace\text{상등 signature}\rbrace\mid\mathcal F\bigr)
$$

변수를 왼쪽 꼭짓점, 제약을 오른쪽 꼭짓점으로 두고 변수가 제약에 나타날 때마다 변을 하나 긋는다. 변수 꼭짓점의 상등 signature 가 그 변수에 닿은 변에 모두 같은 값을 적게 하므로, 값이 $0$ 이 아닌 변 배정과 변수 배정이 일대일로 대응한다. 직관 절의 $\lbrack 0,1,0\rbrack$ 처럼 상등이 아닌 signature 만 쓰는 Holant 문제는 이 꼴로 적히지 않는다.

## Holant 정리

$T$ 를 가역 $2\times 2$ 행렬이라 한다. 왼쪽 signature $f$ 를 길이 $2^k$ 인 행벡터로 보아 $fT^{\otimes k}$ 로, 오른쪽 signature $g$ 를 열벡터로 보아 $(T^{-1})^{\otimes k}g$ 로 바꾸어도 Holant 값은 같다. 이를 Valiant 의 **Holant 정리(Holant theorem)** 라 한다[^1].

증명의 요지. 이분 그래프의 Holant 값은 변마다 왼쪽 끝의 첨자와 오른쪽 끝의 첨자를 맞추어 더한 텐서 축약이다. 변마다 $TT^{-1}=I$ 를 끼워 넣으면 값이 바뀌지 않고, $T$ 를 왼쪽 signature 에, $T^{-1}$ 을 오른쪽 signature 에 묶으면 위의 두 signature 가 된다.

직관 절의 $\lbrack 1,1,0\rbrack$ 에 다음 $T$ 를 쓴다.

$$
T=\begin{pmatrix}1&1\cr 1&-1\end{pmatrix},\qquad T^{\mathsf T}F_{\le 1}T=\begin{pmatrix}3&1\cr 1&-1\end{pmatrix},\qquad T^{-1}F_{\le 1}T^{-\mathsf T}=\frac14\begin{pmatrix}3&1\cr 1&-1\end{pmatrix}
$$

왼쪽 꼭짓점은 $\lbrack 3,1,-1\rbrack$, 오른쪽 꼭짓점은 $\frac14\lbrack 3,1,-1\rbrack$ 이 된다. 두 행렬의 곱의 제곱은 다음과 같고, 대각합이 $112/16=7$ 로 바꾸기 전의 값과 같다.

$$
\Bigl(\frac14\begin{pmatrix}3&1\cr 1&-1\end{pmatrix}^2\Bigr)^2=\frac1{16}\begin{pmatrix}104&24\cr 24&8\end{pmatrix}
$$

## matchgate

바깥 꼭짓점 몇 개를 정한 가중 평면 그래프를 **matchgate** 라 한다. 바깥 꼭짓점이 $k$ 개인 matchgate 의 signature 는, 입력에서 $1$ 인 자리의 바깥 꼭짓점을 지운 그래프의 가중 완전 매칭 수를 값으로 하는 함수다.

한 꼭짓점에 바깥 꼭짓점 두 개를 이은 별은, 바깥 꼭짓점 하나를 지울 때만 완전 매칭이 하나 있으므로 signature 가 $\lbrack 0,1,0\rbrack$ 이다. 바깥 꼭짓점 두 개를 변 하나로 이은 그래프는 signature 가 상등 $\lbrack 1,0,1\rbrack$ 이다.

완전 매칭은 꼭짓점 수가 짝수일 때만 있으므로, matchgate 의 signature 는 $0$ 이 아닌 값이 모두 입력의 $1$ 의 개수가 짝수인 자리에 있거나 모두 홀수인 자리에 있다. $\lbrack 1,1,0\rbrack$ 과 $\lbrack 3,1,-1\rbrack$ 은 이 조건을 어기므로 matchgate 로 만들 수 없다.

## 평면 그래프에서의 계산

평면 그래프의 모든 꼭짓점 signature 가 matchgate 의 signature 이면 Holant 값이 다항시간에 계산된다. 꼭짓점마다 그 matchgate 를 넣고 그래프의 변으로 바깥 꼭짓점을 이으면 큰 평면 그래프가 생기고, 그 완전 매칭 가운데 변 $e$ 를 쓰는 것이 $\sigma(e)=1$ 인 배정에 대응한다. 그래서 Holant 값이 큰 그래프의 가중 완전 매칭 수와 같고, 이 수는 [Kasteleyn 정리](kasteleyn-theorem.md)의 Pfaffian 계산으로 다항시간에 나온다.

## 홀로그래픽 알고리즘

Holant 정리의 $T$ 를 잘 골라 모든 signature 를 matchgate 의 signature 로 바꾼 뒤 평면 그래프의 완전 매칭 수를 세는 방법을 **홀로그래픽 알고리즘(holographic algorithm)** 이라 한다[^1]. Valiant 는 이 방법으로, 평면이고 각 변수가 부정 없이 두 번씩 나타나는 3CNF(conjunctive normal form) 식, 곧 리터럴 세 개짜리 절들의 논리곱의 만족 배정 수를 $7$ 로 나눈 나머지가 다항시간에 계산됨을 보였다. 같은 수를 $2$ 로 나눈 나머지를 구하는 문제는 ⊕P-완전이다[^1].

## 이분법

복소수 값 대칭 signature 의 여러 부류에서, $\mathrm{Holant}(\mathcal F)$ 는 다항시간에 계산되거나, 평면 그래프에서만 홀로그래픽 알고리즘으로 다항시간에 계산되거나, #P-어렵다는 세 갈래의 분류가 증명되었다[^2].

# 활용

- 매칭 세기. 모든 꼭짓점에 $\lbrack 0,1,0,\dots,0\rbrack$ 을 두면 완전 매칭의 수이고, $\lbrack 1,1,0,\dots,0\rbrack$ 을 두면 매칭의 수다. 앞의 것은 matchgate 의 signature 라 평면 그래프에서 다항시간이고, 뒤의 것은 matchgate 절의 짝홀 조건을 어긴다.
- 셈 CSP. 셈 CSP 이분법 정리의 문제는 왼쪽에 상등 signature 를 둔 Holant 문제이므로, Holant 문제의 분류가 셈 CSP 의 분류를 포함한다.
- 통계역학의 분배함수. 꼭짓점 주위의 화살표 배치에 무게를 주는 6 꼭짓점 모형(six-vertex model)의 분배함수는 $4$ 정칙 그래프 위의 입력 $4$ 개짜리 signature 로 적은 Holant 값이다[^2]. 이량체 모형(dimer model)의 분배함수는 완전 매칭의 가중 합이다.

[^1]: Leslie G. Valiant, "Holographic algorithms", *SIAM Journal on Computing* 37 (2008), 1565–1594.
[^2]: Jin-Yi Cai and Xi Chen, *Complexity Dichotomies for Counting Problems, Volume 1: Boolean Domain*, Cambridge University Press, 2017.

# 연관 문서

## 선수지식

- [셈 CSP 이분법 정리](counting-csp-dichotomy.md)
- [Kasteleyn 정리](kasteleyn-theorem.md)

## 더 알아보기

아직 연결한 문서가 없다.

#complexity #computation #combinatorics #graph_theory
