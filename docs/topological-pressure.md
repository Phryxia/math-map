# 위상 압력

# 개요

**위상 압력(topological pressure)** 은 기호열에 무게를 주었을 때 길이 $n$ 인 낱말들의 무게 합이 $n$ 에 대해 지수로 느는 비율이다. $0$ 과 $1$ 로 된 문자열에서 글자 $1$ 마다 무게 $2$, 글자 $0$ 마다 무게 $1$ 을 곱하면, 길이 $n$ 인 문자열의 무게 합은 $3^n$ 이고 그 합의 대부분은 $1$ 의 비율이 $2/3$ 가까이인 문자열에서 나온다. 위상 압력은 이 증가율 $\log 3$ 을 문자열의 개수에서 오는 몫(엔트로피)과 무게에서 오는 몫의 합으로 가르고, 합을 가장 크게 하는 확률측도로 전형적인 문자열의 통계를 정한다.

# 직관

길이 $n$ 인 $0,1$ 문자열 가운데 $1$ 이 $k$ 개인 것은 $\binom nk$ 개이고 각각의 무게는 $2^k$ 다. 그래서 모든 $k$ 에 대해 $\binom nk 2^k$ 를 더한 무게 합은 이항정리로 $3^n$ 이다. 무게가 모두 $1$ 이면 합은 $2^n$ 이고, 그 증가율 $\log 2$ 가 [유한형 이동](shifts-of-finite-type.md)의 위상 엔트로피다.

$1$ 의 비율이 $p$ 인 문자열들의 무게 합은 $\binom{n}{pn}2^{pn}$ 이다. Stirling 근사(Stirling's approximation)로 $\log\binom{n}{pn}$ 을 $n$ 으로 나눈 값은 $-p\log p-(1-p)\log(1-p)$ 로 가므로, 이 무게 합의 증가율은 다음 식이다.

$$
-p\log p-(1-p)\log(1-p)+p\log 2
$$

이 식은 $p=2/3$ 에서 최댓값 $\log 3$ 을 가진다. $p$ 가 다른 문자열들은 증가율이 $\log 3$ 보다 작아서, $n$ 이 커지면 전체 무게 합에서 차지하는 비율이 $0$ 으로 간다.

식의 앞 두 항은 $1$ 을 확률 $p$ 로 고르는 Bernoulli 측도의 엔트로피이고, 뒤 항은 글자 하나의 무게의 로그 $\varphi$ 를 그 측도로 평균한 것이다. 그래서 "엔트로피 더하기 무게의 평균" 을 측도에 대해 최대로 한 값이 무게 합의 증가율과 같다. 이것이 성질 절의 변분 원리이고, 최대를 주는 측도를 평형 상태라 한다.

# 정의

## 압력

유한 알파벳 $\mathcal A$ 위의 한쪽 이동 공간 $X\subseteq\mathcal A^{\mathbb N}$ 과 이동 사상 $\sigma$ 를 둔다. $X$ 에 나타나는 길이 $n$ 인 낱말의 집합을 $B_n(X)$, 낱말 $w$ 로 시작하는 점의 집합을 원기둥 $\lbrack w\rbrack$ 라 한다. 연속함수 $\varphi:X\to\mathbb R$ 를 퍼텐셜(potential)이라 하고, 그 Birkhoff 합(Birkhoff sum)은 다음 함수다.

$$
S_n\varphi(x)=\sum\varphi(\sigma^kx)
$$

합은 $k=0$ 부터 $n-1$ 까지 걸친다. $\varphi$ 의 **위상 압력** 은 다음 극한이다[^1].

$$
P(\varphi)=\lim_{n\to\infty}\frac1n\log\sum\exp\Bigl(\sup_{x\in\lbrack w\rbrack}S_n\varphi(x)\Bigr)
$$

합은 $B_n(X)$ 의 모든 낱말 $w$ 에 걸친다. 로그 안의 합을 $Z_n$ 이라 하면 $Z_{m+n}\le Z_mZ_n$ 이므로 [Fekete 보조정리](fekete-lemma.md)로 극한이 존재한다. $\varphi=0$ 이면 $P(0)$ 은 $X$ 의 위상 엔트로피다. 일반적인 콤팩트 거리공간 위의 연속사상에서는 낱말 대신 $(n,\varepsilon)$ 분리 집합의 점들로 합을 잡는다[^2].

예. $X=\lbrace 0,1\rbrace^{\mathbb N}$ 이고 $\varphi(x)$ 가 $x_0=0$ 이면 $0$, $x_0=1$ 이면 $\log 2$ 이다. $\exp S_n\varphi$ 는 낱말에 든 $1$ 의 개수 $k$ 에 대해 $2^k$ 이므로 $Z_n=3^n$ 이고 $P(\varphi)=\log 3$ 이다.

## 평형 상태

$\sigma$ 불변 확률측도 $\mu$ 가 다음 최댓값을 주면 $\mu$ 를 $\varphi$ 의 **평형 상태(equilibrium state)** 라 한다. $h_\mu(\sigma)$ 는 $\mu$ 에 대한 [Kolmogorov–Sinai 엔트로피](kolmogorov-sinai-entropy.md)다.

$$
\sup_{\mu}\Bigl(h_\mu(\sigma)+\int\varphi\thinspace d\mu\Bigr)
$$

예. 위 예에서 $1$ 을 확률 $p$ 로 고르는 Bernoulli 측도의 값은 직관 절의 식이고, $p=2/3$ 에서 최대 $\log 3$ 이다. 성질 절의 변분 원리로 이 값이 모든 불변측도에 대한 상한이므로, 확률 $2/3$ 의 Bernoulli 측도가 평형 상태다.

## Gibbs 측도

확률측도 $\mu$ 가 $\varphi$ 의 **Gibbs 측도(Gibbs measure)** 라는 것은 상수 $C\ge 1$ 이 있어서 모든 $n$ 과 모든 $x\in X$ 에 대해 다음 부등식이 성립한다는 것이다[^1].

$$
C^{-1}\le\frac{\mu(\lbrack x_0\cdots x_{n-1}\rbrack)}{\exp\bigl(S_n\varphi(x)-nP(\varphi)\bigr)}\le C
$$

원기둥 하나의 측도가 그 낱말의 무게를 전체 증가율로 나눈 값과 상수배 안에서 같다. 위 예의 Bernoulli 측도는 $\mu(\lbrack w\rbrack)=2^k/3^n$ 이므로 $C=1$ 로 Gibbs 측도다.

# 성질

## 변분 원리

정리. 콤팩트 거리공간 위의 연속사상 $T$ 와 연속 퍼텐셜 $\varphi$ 에 대해 다음 등식이 성립한다[^2].

$$
P(\varphi)=\sup_{\mu}\Bigl(h_\mu(T)+\int\varphi\thinspace d\mu\Bigr)
$$

상한은 $T$ 불변 확률측도 전체에 대해 잡는다.

증명은 확률 $p_w$ 와 실수 $c_w$ 에 대해 성립하는 다음 부등식에서 시작한다.

$$
\sum p_w(c_w-\log p_w)\le\log\sum e^{c_w}
$$

두 합은 모든 낱말 $w$ 에 걸치고, 등호는 $p_w$ 가 $e^{c_w}$ 에 비례할 때다. 그러면 이동 공간에서 $p_w=\mu(\lbrack w\rbrack)$, $c_w=\sup_{\lbrack w\rbrack}S_n\varphi$ 로 두고 $n$ 으로 나누어 극한을 취해 $\le$ 를 얻는다. $\ge$ 는 무게 $e^{c_w}$ 에 비례하는 낱말 위의 분포를 이동으로 평균한 측도들의 극한점이 준다.

## 존재와 유일성

이동 공간에서 $\mu\mapsto h_\mu(\sigma)$ 는 위반연속이므로 평형 상태가 존재한다. $X$ 가 섞임 유한형 이동이고 $\varphi$ 가 Hölder 연속이면 평형 상태는 하나뿐이고, 그 측도가 $\varphi$ 의 Gibbs 측도다[^1].

## Ruelle 전이 작용소

퍼텐셜 $\varphi$ 의 **전이 작용소(transfer operator)** 는 $X$ 위의 연속함수에 다음 식으로 작용한다.

$$
(\mathcal L_\varphi f)(x)=\sum e^{\varphi(y)}f(y)
$$

합은 $\sigma y=x$ 인 모든 $y$ 에 걸친다.

정리(Ruelle–Perron–Frobenius). $X$ 가 섞임 유한형 이동이고 $\varphi$ 가 Hölder 연속이면 $\mathcal L_\varphi$ 는 단순 고윳값 $\lambda=e^{P(\varphi)}$ 를 가지고, 양의 고유함수 $h$ 와 $\mathcal L_\varphi^\ast\nu=\lambda\nu$ 인 확률측도 $\nu$ 가 있다. $\int h\thinspace d\nu=1$ 로 맞추면 $h\nu$ 가 평형 상태다[^1].

$\varphi$ 가 처음 두 글자로만 정해지면 $\mathcal L_\varphi$ 는 성분이 $e^{\varphi(ij)}$ 인 음 아닌 행렬로 적히고, 이 정리는 그 행렬의 [Perron–Frobenius 정리](perron-frobenius.md)다. 위 예에서는 $\mathcal L_\varphi 1=1+2=3$ 이어서 $\lambda=3=e^{P(\varphi)}$ 다.

## 압력의 미분

$\varphi$ 와 $\psi$ 가 Hölder 연속이고 $\varphi$ 의 평형 상태가 하나뿐인 $\mu_\varphi$ 이면 $t\mapsto P(\varphi+t\psi)$ 는 미분가능하고, 그 미분은 다음 값이다.

$$
\frac{d}{dt}P(\varphi+t\psi)\Big\vert_{t=0}=\int\psi\thinspace d\mu_\varphi
$$

위 예에서 글자 $1$ 의 무게의 로그를 $b$ 로 두면 $P=\log(1+e^b)$ 이고, $b$ 로 미분한 $e^b/(1+e^b)$ 는 $b=\log 2$ 에서 평형 상태의 $\mu(\lbrack 1\rbrack)=2/3$ 이다.

# 활용

- [Bowen 공식](bowen-formula.md). 확대 반발 집합의 [Hausdorff 차원](hausdorff-dimension.md)은 $t\mapsto P(-t\log\lvert f'\rvert)$ 의 영점이다.
- [Ising 모형](ising-model.md). 1차원 사슬에서 $\varphi$ 를 이웃한 두 스핀의 에너지에 $-\beta$ 를 곱한 것으로 두면 압력은 분배함수의 로그를 사슬 길이로 나눈 극한이고, 전이 작용소가 전달 행렬이다.
- [큰 편차](large-deviations.md). Birkhoff 평균 $S_n\psi/n$ 의 큰 편차 비율 함수는 $t\mapsto P(\varphi+t\psi)-P(\varphi)$ 의 Legendre 변환이다.

[^1]: R. Bowen, *Equilibrium States and the Ergodic Theory of Anosov Diffeomorphisms*, Lecture Notes in Mathematics 470, Springer, 1975.
[^2]: P. Walters, "A variational principle for the pressure of continuous transformations", American Journal of Mathematics 97 (1975), 937–971.

# 연관 문서

## 선수지식

- [Kolmogorov–Sinai 엔트로피](kolmogorov-sinai-entropy.md)
- [유한형 이동](shifts-of-finite-type.md)

## 더 알아보기

- [Bowen 공식](bowen-formula.md)

#measure_theory #probability #analysis #information_theory
