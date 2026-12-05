# 다형 분지과정

# 개요

**다형 분지과정(multitype branching process)** 은 개체마다 형(type)이 있고, 각 개체가 자기 형에 따라 정해진 분포로 여러 형의 자손을 낳아 다음 세대를 만드는 확률과정이다. 다 자란 토끼 한 쌍이 매달 새끼 한 쌍을 낳고 새끼 한 쌍은 한 달 뒤 다 자란다면, 다 자란 쌍과 새끼 쌍의 수가 서로를 정하며 함께 자란다. 각 형이 평균 몇 명의 각 형을 낳는지를 적은 행렬의 가장 큰 고윳값이 개체 수의 성장률을 정하고, 그 고유벡터가 형의 비율을 정한다.

# 직관

다 자란 쌍을 형 $1$, 새끼 쌍을 형 $2$ 로 둔다. 한 달 뒤 형 $1$ 은 자신과 새끼 한 쌍, 곧 형 $1$ 하나와 형 $2$ 하나가 되고, 형 $2$ 는 형 $1$ 하나가 된다. 세대 $n$ 의 형별 개체 수를 행벡터 $Z_n$ 으로 쓰면 $Z_{n+1}=Z_nM$ 이고 $M$ 은 다음 행렬이다.

$$M=\begin{pmatrix}1&1\cr 1&0\end{pmatrix}$$

$Z_0=(1,0)$ 에서 시작하면 $Z_n$ 은 $(1,0)$, $(1,1)$, $(2,1)$, $(3,2)$, $(5,3)$ 으로 [Fibonacci 수](fibonacci-numbers.md)를 따른다. 총수는 한 달에 대략 $\varphi=(1+\sqrt5)/2\approx 1.618$ 배가 되고, 다 자란 쌍의 비율은 $1/\varphi\approx 0.618$ 로 다가간다. $\varphi$ 는 $M$ 의 가장 큰 고윳값이고 $(\varphi,1)$ 이 그 고유벡터다.

출산이 확률적이어서 형 $1$ 이 새끼를 낳지 못하는 달이 있으면 $Z_n$ 은 확률변수다. 그래도 $Z_{n+1}$ 의 조건부 평균은 $Z_nM$ 이다. 성장률과 비율이 평균 행렬 $M$ 의 고윳값과 고유벡터로 정해지는지, 가계가 끊길 확률은 얼마인지가 물음이다.

# 정의

형의 집합을 $\lbrace 1,\dots,d\rbrace$ 로 둔다. 형 $i$ 의 개체는 형별 자손 수 벡터 $\xi^{(i)}\in\mathbb Z\_{\ge 0}^d$ 를 정해진 분포에서 뽑고, 모든 개체의 뽑기는 독립이다. 세대 $n$ 의 형별 개체 수 $Z_n\in\mathbb Z\_{\ge 0}^d$ 는 세대 $n-1$ 의 모든 개체가 뽑은 벡터의 합이다. 이 과정을 **다형 분지과정** 이라 한다.

**평균 행렬(mean matrix)** $M$ 은 형 $i$ 의 개체가 낳는 형 $j$ 자손의 평균을 $(i,j)$ 성분으로 갖는 $d\times d$ 행렬이다. 직관 절의 토끼에서는 출산이 확실하므로 평균 행렬이 그 절의 $M$ 이다.

$M$ 이 [Perron–Frobenius 정리](perron-frobenius.md)의 원시 행렬이면 $M$ 은 절댓값이 가장 큰 양의 고윳값 $\rho$ 를 갖고, 그에 대한 양의 오른쪽 고유벡터 $u$ 와 왼쪽 고유벡터 $v$ 가 있다. $v\cdot u=1$ 로 정규화한다.

# 성질

## 평균의 성장

$\mathbb E\lbrack Z_n\rbrack=Z_0M^n$ 이다. $M$ 이 원시적이면 $M^n/\rho^n$ 이 행렬 $uv$ 로 수렴하므로, 평균 개체 수는 $\rho^n$ 의 속도로 자라고 형의 평균 비율은 $v$ 의 비율로 간다. 직관 절에서는 $\rho=\varphi$, $u=v=(\varphi,1)/\sqrt{\varphi^2+1}$ 이다.

## 소멸 판정

각 형에 생성함수 $f_i(s)=\mathbb E\lbrack s_1^{\xi^{(i)}\_1}\cdots s_d^{\xi^{(i)}\_d}\rbrack$ 를 두고, 형 $i$ 하나에서 시작한 가계가 끊길 확률을 $q_i$ 라 하자. 벡터 $q=(q_1,\dots,q_d)$ 는 $f(s)=s$ 의 $\lbrack 0,1\rbrack^d$ 위의 가장 작은 해다.

정리. $M$ 이 원시적이고 과정이 특이하지 않으면, 곧 모든 개체가 정확히 하나의 자손만 낳는 경우가 아니면, $q=(1,\dots,1)$ 인 것은 $\rho\le 1$ 과 동치다[^1]. 한 형 과정의 $m\le 1$ 판정이 고윳값 $\rho\le 1$ 로 바뀐다.

## Martingale

$W_n=(Z_n\cdot u)/\rho^n$ 은 음이 아닌 [martingale](martingales.md)이다. $\mathbb E\lbrack Z_{n+1}\mid Z_n\rbrack=Z_nM$ 이고 $Mu=\rho u$ 이므로 다음이 나온다.

$$\mathbb E\lbrack Z_{n+1}\cdot u\mid Z_n\rbrack=Z_nMu=\rho\thinspace(Z_n\cdot u)$$

따라서 $W_n$ 은 거의 확실하게 극한 $W$ 로 수렴한다.

## Kesten–Stigum 정리

정리(Kesten–Stigum)[^2]. $M$ 이 원시적이고 $\rho\gt 1$ 이라 하자. 모든 형 $i$ 에서 $\mathbb E\lbrack\vert\xi^{(i)}\vert\log^+\vert\xi^{(i)}\vert\rbrack\lt\infty$ 이면 거의 확실하게 다음이 성립하고, $\lbrace W\gt 0\rbrace$ 은 생존 사건과 같다.

$$\lim_{n\to\infty}\frac{Z_n}{\rho^n}=W\thinspace v$$

이 조건이 한 형에서라도 깨지면 $W=0$ 이다. $\vert\xi\vert$ 는 성분의 합이다. 살아남은 가계에서 개체 수는 $\rho^n$ 의 속도로 자라고, 형의 비율은 우연과 관계없이 $v$ 의 비율로 간다. 한 형인 경우가 [Kesten–Stigum 정리](kesten-stigum-theorem.md) 문서의 정리다.

# 활용

- 나이 구조가 있는 인구. 나이대를 형으로 두면 평균 행렬이 [Leslie 행렬](leslie-matrices.md)의 전치이고, $\rho$ 가 인구의 장기 성장률, $v$ 가 안정된 나이 분포다.
- [나무 위의 재구성 문제](tree-reconstruction.md). 뿌리의 상태를 형으로 두고 자식에게 상태가 [Markov 연쇄](markov-chains.md)로 전해지는 과정에서, 형의 비율의 흔들림이 $\rho^n$ 에 비해 사라지는지가 Kesten–Stigum 경계를 정한다.
- 감염병 모형. 집단을 나이나 접촉 정도로 나누어 형으로 두면 평균 행렬의 $\rho$ 가 기초 재생산수이고, $\rho\le 1$ 이면 유행이 소멸한다.

[^1]: T. E. Harris, *The Theory of Branching Processes*, Springer (1963), 2 장.

[^2]: H. Kesten, B. P. Stigum, *A limit theorem for multidimensional Galton–Watson processes*, Ann. Math. Statist. **37** (1966), 1211–1223.

# 연관 문서

## 선수지식

- [Perron–Frobenius 정리](perron-frobenius.md)
- [Kesten–Stigum 정리](kesten-stigum-theorem.md)

## 더 알아보기

- [나무 위의 재구성 문제](tree-reconstruction.md)

#probability #linear_algebra #combinatorics
