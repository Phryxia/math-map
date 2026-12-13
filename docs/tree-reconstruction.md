# 나무 위의 재구성 문제

# 개요

**나무 위의 재구성 문제(reconstruction problem on trees)** 는 나무의 뿌리에서 시작한 정보가 가지를 따라 잡음 섞인 채 전해질 때, 깊은 세대의 값만 보고 뿌리의 값을 우연보다 잘 맞힐 수 있는지를 묻는 문제다. 한 사람이 예나 아니오를 두 자녀에게 전하고, 각 자녀가 확률 $\varepsilon$ 으로 뒤집어 다시 두 자녀에게 전하는 일이 $n$ 대 이어지면, $2^n$ 명의 후손이 가진 답으로 첫 사람의 답을 추측할 수 있는지가 이런 물음이다.

자녀 수 $d$ 와 한 세대에 정보가 남는 정도 $\lambda=1-2\varepsilon$ 이 $d\lambda^2\gt 1$ 이면 후손의 다수결이 이미 우연보다 낫고, 이 문턱을 Kesten–Stigum 경계(Kesten–Stigum bound)라 한다.

# 직관

각 사람의 답을 $+1$ 과 $-1$ 로 적고, 첫 사람의 답 $\sigma$ 는 $\pm 1$ 가운데 고르게 뽑혔다고 하자. 한 번 전할 때 부호가 그대로이면 곱이 $1$, 뒤집히면 $-1$ 이다. 그래서 부모와 자녀의 답을 곱한 값의 기댓값은 $(1-\varepsilon)-\varepsilon=1-2\varepsilon=\lambda$ 이다. 전할 때마다 뒤집기가 독립이므로 첫 사람과 $n$ 대 후손 한 명의 답을 곱한 값은 $n$ 개 곱의 곱이고, 기댓값은 $\lambda^n$ 이다.

$n$ 대 후손 $2^n$ 명의 답을 모두 더한 값을 $S_n$ 이라 하면, 한 명의 조건부 평균이 $\lambda^n\sigma$ 이므로 $\mathbb E\lbrack S_n\mid\sigma\rbrack=(2\lambda)^n\sigma$ 다. $S_n$ 의 부호로 $\sigma$ 를 맞히려면 이 평균이 $S_n$ 의 흔들림보다 커야 한다.

후손 두 명의 답의 곱은 두 사람을 잇는 가계 경로의 길이 $\ell$ 에 대해 기댓값이 $\lambda^\ell$ 이다. 가장 가까운 공통 조상이 $j$ 대 위에 있는 두 사람은 $\ell=2j$ 다. 첫 사람을 $2^n$ 명 가운데 고르면, 둘째 사람은 그 조상의 다른 자녀 쪽 $2^{j-1}$ 명 가운데 하나이므로 그런 순서쌍은 $2^n\cdot 2^{j-1}$ 개다. 자기 자신과의 곱 $2^n$ 개는 늘 $1$ 이다. 그래서 다음을 얻는다.

$$
\begin{aligned}
\mathbb E\lbrack S_n^2\rbrack&=2^n+\sum_{j=1}^{n}2^{n+j-1}\lambda^{2j}\cr
&=2^n\Bigl(1+\frac12\sum_{j=1}^n(2\lambda^2)^j\Bigr)
\end{aligned}
$$

평균의 제곱 $(2\lambda)^{2n}=2^n(2\lambda^2)^n$ 을 이것으로 나눈 비를 본다. 이 비는 신호의 크기를 흔들림의 크기와 견준 값이다.

$$
\frac{(2\lambda)^{2n}}{\mathbb E\lbrack S_n^2\rbrack}=\frac{(2\lambda^2)^n}{1+\frac12\sum_{j=1}^n(2\lambda^2)^j}
$$

$x=2\lambda^2\gt 1$ 이면 분모의 합이 등비급수로 $x(x^n-1)/(x-1)$ 이고 마지막 항이 가장 크다. 그래서 비가 $2(x-1)/x\gt0$ 으로 가고, $S_n$ 의 부호가 $\sigma$ 와 같을 확률이 $n$ 에 상관없이 $1/2$ 보다 일정량 크다. 예를 들어 $\varepsilon=0.1$ 이면 $\lambda=0.8$, $x=1.28$ 이다.

$x\lt 1$ 이면 분모가 유한한 값으로 가므로 비가 $x^n$ 처럼 $0$ 에 간다.

# 정의

## 나무 위의 전파

$T$ 를 뿌리 $\rho$ 가 있는 나무라 하고, 유한집합 $A$ 위의 [Markov 연쇄](markov-chains.md) 전이행렬 $M$ 을 하나 둔다. 뿌리의 값 $\sigma_\rho$ 를 $M$ 의 정상분포에서 뽑고, 각 마디의 값을 부모의 값에서 $M$ 으로 한 걸음 옮겨 서로 독립으로 정한다. 이렇게 정한 $\lbrace\sigma_v\rbrace$ 를 $T$ 위의 **전파(broadcast process)** 라 한다.

직관 절의 예는 $A=\lbrace +1,-1\rbrace$ 이고 모든 마디의 자녀가 $2$ 명이고 $M$ 이 확률 $\varepsilon$ 으로 부호를 뒤집는 행렬이다. 이 $M$ 을 이진 대칭 채널(binary symmetric channel)이라 한다.

$$
M=\begin{pmatrix}1-\varepsilon&\varepsilon\cr\varepsilon&1-\varepsilon\end{pmatrix}
$$

벡터 $(1,1)$ 에 곱하면 그대로이고 $(1,-1)$ 에 곱하면 $1-2\varepsilon$ 배가 되므로, 고윳값은 $1$ 과 $\lambda=1-2\varepsilon$ 이다.

## 재구성 가능성

깊이 $n$ 의 마디들의 값을 $\sigma_{L_n}$ 이라 하자. 뿌리 값의 두 값 $a,b$ 를 조건으로 한 $\sigma_{L_n}$ 의 두 분포 사이의 전체 변동 거리를 $\Delta_n(a,b)$ 라 한다. 어떤 $a,b$ 에서 $\lim_n\Delta_n(a,b)\gt 0$ 이면 전파가 **재구성 가능(reconstructible)** 하다고 한다.

직관 절의 예에서 재구성 가능은 깊이 $n$ 의 값들로 만든 어떤 추측이 $n$ 에 상관없이 확률 $\frac12+\delta$ 이상으로 $\sigma$ 를 맞힌다는 것과 같다. 다수결은 그런 추측 가운데 하나다.

# 성질

## Kesten–Stigum 경계

$M$ 의 고윳값 가운데 절댓값이 두 번째로 큰 것을 $\lambda$ 라 하자. $T$ 가 모든 마디의 자녀가 $d$ 명인 나무이면 다음이 성립한다.

정리(Kesten–Stigum)[^1]. $d\lambda^2\gt 1$ 이면 전파는 재구성 가능하고, 깊이 $n$ 의 값마다 개수를 센 것만으로 뿌리를 우연보다 잘 맞힌다.

값을 형으로 보면 깊이 $n$ 의 값별 개수는 [다형 분지과정](multitype-branching-processes.md)이다. 값이 $a$ 인 마디는 자녀 $d$ 명을 두고 각 자녀가 $M$ 의 행 $a$ 를 따라 값을 받으므로, 평균 행렬은 $dM$ 이고 고윳값은 $M$ 의 고윳값에 $d$ 를 곱한 $d$ 와 $d\lambda$ 다. [Kesten–Stigum 정리](kesten-stigum-theorem.md)의 다형 판과 함께 증명된 [중심극한정리](central-limit-theorem.md)에서 개수의 $d\lambda$ 방향 성분은 $(d\lambda)^n$ 으로 자라고 흔들림은 $d^{n/2}$ 규모이므로, $d\lambda^2\gt 1$ 이면 성분이 흔들림을 이긴다. 직관 절의 계산이 $d=2$ 인 경우다.

$d\lambda^2$ 의 뜻은 직관 절의 비와 같다. 신호 $(d\lambda)^n$ 의 제곱을 흔들림의 제곱 $d^n$ 으로 나누면 $(d\lambda^2)^n$ 이다. $d\lambda^2\lt 1$ 이면 개수만 쓰는 추측은 모두 우연에 가까워진다[^2].

## 이진 대칭 채널의 문턱

정리(Bleher–Ruiz–Zagrebnov, Evans–Kenyon–Peres–Schulman)[^3][^4]. 이진 대칭 채널의 전파는 $d\lambda^2\gt 1$ 일 때만 재구성 가능하다. $d$ 진 나무 대신 일반 나무 $T$ 에서는 $d$ 를 $T$ 의 분지수(branching number)로 바꾼 같은 문턱이 성립한다.

이진 대칭 채널에서는 Kesten–Stigum 경계가 정확한 문턱이다. $d=2$ 이면 $2\lambda^2\gt1$ 이 $\lambda\gt 1/\sqrt 2$ 이고, $\lambda=1-2\varepsilon$ 을 풀면 $\varepsilon\lt(1-1/\sqrt 2)/2\approx 0.146$ 이다. 한 번 전할 때 열에 한 번쯤 틀리는 $\varepsilon=0.1$ 은 재구성 가능하고, $0.2$ 는 불가능하다.

$\lbrace\sigma_v\rbrace$ 는 나무 위의 경계 조건 없는 [Ising 모형](ising-model.md)과 분포가 같다. 나무에는 순환이 없어서 Ising 측도가 간선마다의 인수로 나뉘고, 뿌리에서 아래로 한 간선씩 조건부로 뽑는 것과 같기 때문이다. 간선 하나에서 같은 부호와 다른 부호의 확률비를 맞추면 $e^{2\beta}=(1-\varepsilon)/\varepsilon$ 이다. 이것을 넣으면 $\lambda$ 가 $\tanh\beta$ 와 같아진다.

$$
\begin{aligned}
\tanh\beta&=\frac{e^{2\beta}-1}{e^{2\beta}+1}\cr
&=\frac{(1-\varepsilon)/\varepsilon-1}{(1-\varepsilon)/\varepsilon+1}\cr
&=1-2\varepsilon
\end{aligned}
$$

재구성 불가능은 무한 나무 위의 경계 조건 없는 Ising 측도가 극점(extremal)이라는 것과 동치다.

## 문턱이 Kesten–Stigum 경계와 다른 경우

값이 $q$ 가지이고 확률 $\varepsilon$ 으로 다른 $q-1$ 가지 가운데 하나로 고르게 바뀌는 대칭 채널, 곧 [Potts 모형](potts-model.md)의 전파에서는 $q\ge 5$ 이면 $d$ 가 클 때 $d\lambda^2\lt 1$ 인데도 재구성 가능한 범위가 있다[^5]. 개수를 세는 추측은 이 범위에서 실패하고, 깊이 $n$ 의 값 전체의 배치를 쓰는 추측만 성공한다.

# 활용

- [확률적 블록 모형](stochastic-block-model.md)의 검출 문턱. 정점 $n$ 개를 두 무리로 나누고 같은 무리 안의 정점 쌍은 확률 $a/n$, 다른 무리 사이는 $b/n$ 으로 이은 무작위 그래프에서, 정점 하나의 근방은 평균 자녀 수 $d=(a+b)/2$ 이고 $\lambda=(a-b)/(a+b)$ 인 전파를 가진 나무와 비슷하다. 무리를 우연보다 잘 가를 수 있는 문턱이 $d\lambda^2=1$ 이다. 두 값을 넣으면 $d\lambda^2=(a-b)^2/(2(a+b))$ 이므로 문턱은 $(a-b)^2=2(a+b)$ 다[^6].
- 계통수 복원. 공통 조상의 서열이 계통수를 따라 돌연변이를 겪으며 전해진다고 보면, 잎의 서열만으로 나무를 복원하는 데 필요한 서열 길이가 재구성 문턱의 어느 쪽인지에 따라 잎 수의 로그 규모와 다항식 규모로 갈린다[^7].

[^1]: H. Kesten, B. P. Stigum, *Additional limit theorems for indecomposable multidimensional Galton–Watson processes*, Ann. Math. Statist. **37** (1966), 1463–1481.

[^2]: E. Mossel, Y. Peres, *Information flow on trees*, Ann. Appl. Probab. **13** (2003), 817–844.

[^3]: P. M. Bleher, J. Ruiz, V. A. Zagrebnov, *On the purity of the limiting Gibbs state for the Ising model on the Bethe lattice*, J. Stat. Phys. **79** (1995), 473–482.

[^4]: W. Evans, C. Kenyon, Y. Peres, L. J. Schulman, *Broadcasting on trees and the Ising model*, Ann. Appl. Probab. **10** (2000), 410–433.

[^5]: E. Mossel, *Reconstruction on trees: beating the second eigenvalue*, Ann. Appl. Probab. **11** (2001), 285–300. A. Sly, *Reconstruction for the Potts model*, Ann. Probab. **39** (2011), 1365–1406.

[^6]: E. Mossel, J. Neeman, A. Sly, *Reconstruction and estimation in the planted partition model*, Probab. Theory Related Fields **162** (2015), 431–461.

[^7]: E. Mossel, *Phase transitions in phylogeny*, Trans. Amer. Math. Soc. **356** (2004), 2379–2404.

# 연관 문서

## 선수지식

- [다형 분지과정](multitype-branching-processes.md)
- [Ising 모형](ising-model.md)

## 더 알아보기

- [확률적 블록 모형](stochastic-block-model.md)

#probability #information_theory #graph_theory
