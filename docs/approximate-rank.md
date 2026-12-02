# 근사 계수

# 개요

**근사 계수(approximate rank)** 는 주어진 행렬의 모든 성분을 정해 둔 오차 안에서 맞추는 행렬 가운데 가장 작은 계수다. 두 사람이 각자 가진 수가 같은지 확인하는 문제의 행렬은 단위행렬이라 계수가 크지만, 동전을 던져 가며 확인하는 방법은 적은 통신으로 끝난다. 동전을 쓰는 방법이 내는 답의 확률을 행렬로 적으면 단위행렬에 가깝고 계수가 작은 행렬이 되므로, 근사 계수가 동전을 쓰는 통신의 하한을 준다.

# 직관

앨리스와 밥이 각자 $1$ 부터 $N$ 까지의 수 $x$, $y$ 를 가지고 $x=y$ 인지 알려 한다. 답을 $(x,y)$ 성분에 적은 행렬은 $N\times N$ 단위행렬 $I_N$ 이고 계수가 $N$ 이다.

동전을 써서 틀릴 확률을 $\varepsilon$ 이하로 허용하면, 답이 $1$ 일 확률을 적은 행렬 $P$ 는 대각 성분이 $1-\varepsilon$ 이상, 나머지 성분이 $\varepsilon$ 이하다. $N=2$ 에서 $P$ 의 계수가 $1$ 일 수 있는지 본다. 행렬식은 다음을 만족한다.

$$
p\_{11}p\_{22}-p\_{12}p\_{21}\ge(1-\varepsilon)^2-\varepsilon^2=1-2\varepsilon
$$

$\varepsilon\lt 1/2$ 이면 행렬식이 양수라 계수가 $2$ 다. $\varepsilon=1/2$ 이면 성분이 모두 $1/2$ 인 계수 $1$ 행렬이 조건을 만족한다.

$N$ 이 크면 사정이 다르다. 길이 $1$ 인 벡터 $v_1,\dots,v_N$ 을 $\mathbb R^k$ 에서 무작위로 뽑으면, 서로 다른 두 벡터의 내적은 $k$ 가 클수록 $0$ 근처에 모인다. 내적을 $(i,j)$ 성분에 적은 행렬은 대각 성분이 $1$ 이고 나머지가 작으며, 계수가 $k$ 이하다. $k$ 가 $\log N/\varepsilon^2$ 의 상수배이면 나머지 성분이 모두 $\varepsilon$ 이하가 되어, 계수 $N$ 인 단위행렬을 계수 $O(\log N)$ 인 행렬로 맞춘다.

# 정의

실행렬 $M$ 과 $\varepsilon\ge 0$ 에 대해 다음 값을 $M$ 의 $\varepsilon$ 근사 계수라 하고 $\mathrm{rank}\_\varepsilon(M)$ 으로 적는다.

$$
\mathrm{rank}\_\varepsilon(M)=\min\lbrace\mathrm{rank}(A):\lvert A\_{ij}-M\_{ij}\rvert\le\varepsilon\text{ for all }i,j\rbrace
$$

$\varepsilon=0$ 이면 보통의 계수다. 직관 절에서 $\varepsilon\lt 1/2$ 이면 $\mathrm{rank}\_\varepsilon(I_2)=2$ 이고 $\mathrm{rank}\_{1/2}(I_2)=1$ 이다.

# 성질

## 확률 통신 복잡도의 하한

함수 $f(x,y)\in\lbrace 0,1\rbrace$ 의 행렬을 $M_f$ 라 하고, 각자 자기 동전만 쓰는 사적 동전(private coin) 규약이 비트 $c$ 개를 주고받아 오답 확률 $\varepsilon$ 이하로 $f$ 를 계산한다고 하자. 그러면 다음이 성립한다.

$$
\mathrm{rank}\_\varepsilon(M_f)\le 2^c
$$

증명의 요지. 규약 나무의 잎은 $2^c$ 개 이하다. 두 사람의 동전이 독립이므로 입력 $(x,y)$ 에서 잎 $\ell$ 에 이를 확률은 앨리스 쪽 확률 $a\_\ell(x)$ 와 밥 쪽 확률 $b\_\ell(y)$ 의 곱이다. 답이 $1$ 일 확률은 답이 $1$ 인 잎에 대한 이 곱의 합이라 계수가 $2^c$ 이하이고, 성분마다 $M_f$ 와 $\varepsilon$ 이하로 차이 난다.

[로그 계수 추측](log-rank-conjecture.md)이 결정적 통신과 $\log\mathrm{rank}(M_f)$ 를 잇듯, 이 부등식은 확률 통신과 $\log\mathrm{rank}\_\varepsilon(M_f)$ 를 잇는다. [통신 복잡도](communication-complexity.md)의 하한 방법 가운데 계수 방법을 동전을 쓰는 규약으로 넓힌 것이다.

두 사람이 같은 동전을 보는 공개 동전(public coin) 규약에는 이 증명이 바로 쓰이지 않는다. 잎에 이를 확률이 곱 꼴로 갈라지지 않기 때문이다. Newman 정리(Newman's theorem)로 오답 확률 $\varepsilon$ 인 공개 동전 규약은 비트 $O(\log n+\log(1/\delta))$ 개를 더 써서 오답 확률 $\varepsilon+\delta$ 인 사적 동전 규약으로 바뀌므로, 공개 동전 비용은 $\log\mathrm{rank}\_{\varepsilon+\delta}(M_f)$ 에서 이만큼을 뺀 값 이상이다[^4].

## 단위행렬의 근사 계수

직관 절의 무작위 벡터 구성은 [Johnson–Lindenstrauss 보조정리](johnson-lindenstrauss-lemma.md)의 증명과 같은 집중 부등식을 쓴다. 이것으로 $\mathrm{rank}\_\varepsilon(I_N)=O(\log N/\varepsilon^2)$ 이다. Alon 은 $1/(2\sqrt N)\le\varepsilon\lt 1/2$ 에서 하한도 거의 같은 꼴임을 보였다[^1].

$$
\mathrm{rank}\_\varepsilon(I_N)\ge\frac{c\log N}{\varepsilon^2\log(1/\varepsilon)}
$$

$c$ 는 절대상수다. 같음 판정 함수에서 $N=2^n$ 이면 $\log\mathrm{rank}\_\varepsilon(I_N)$ 은 상수 $\varepsilon$ 에서 $\Theta(\log n)$ 이고, 사적 동전 규약의 비용 $\Theta(\log n)$ 과 맞는다.

## 로그 근사 계수 추측의 반례

확률 통신 복잡도가 $\log\mathrm{rank}\_{1/3}(M_f)$ 의 다항식 이하라는 진술을 로그 근사 계수 추측이라 한다. Chattopadhyay, Mande, Sherif 는 이 진술을 만족하지 않는 함수족을 구성했다[^2]. 그래서 위 부등식의 반대 방향은 다항식 관계로 성립하지 않는다.

# 활용

- 통신 하한. 근사 계수의 하한으로 사적 동전 규약의 비용 하한을 얻는다.
- 양자 통신. 근사 계수의 로그는 양자 통신 복잡도의 하한으로도 쓰인다[^3].

[^1]: N. Alon, "Perturbed identity matrices have high rank: proof and applications", *Combinatorics, Probability and Computing* 18 (2009), 3–15.
[^2]: A. Chattopadhyay, N. S. Mande, S. Sherif, "The log-approximate-rank conjecture is false", *Journal of the ACM* 67 (2020), Article 23.
[^3]: H. Buhrman, R. de Wolf, "Communication complexity lower bounds by polynomials", *Proceedings of the 16th IEEE Conference on Computational Complexity* (2001), 120–130.
[^4]: I. Newman, "Private vs. common random bits in communication complexity", *Information Processing Letters* 39 (1991), 67–71.

# 연관 문서

## 선수지식

- [로그 계수 추측](log-rank-conjecture.md)

## 더 알아보기

아직 연결한 문서가 없다.

#complexity #computation #linear_algebra
