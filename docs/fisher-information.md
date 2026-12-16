# Fisher 정보

# 개요

**Fisher 정보(Fisher information)** 는 관측값이 모르는 모수를 얼마나 정확히 짚을 수 있는지를 재는 양이다. 동전을 $100$ 번 던져 앞면 확률 $p$ 를 추정하면 표본비율의 분산이 $p=0.5$ 에서 $0.0025$, $p=0.99$ 에서 $0.0001$ 이어서 같은 횟수로도 정확도가 $25$ 배 차이가 난다. Fisher 정보는 로그가능도가 모수에 따라 얼마나 가파르게 변하는지를 재어 이 차이를 설명하고, 불편추정량의 분산이 그 역수 이상이라는 하한을 준다.

# 직관

동전의 앞면 확률 $p$ 를 $n=100$ 번 던져 추정한다. 표본비율 $\hat p=k/n$ 의 분산은 $p(1-p)/n$ 이므로 $p=0.5$ 에서 $0.0025$, $p=0.99$ 에서 $0.0001$ 이다. 같은 횟수를 던졌는데 참값에 따라 분산이 약 $25$ 배 차이가 난다.

이 차이는 로그가능도에서 나온다. 앞면이 $k$ 번 나왔을 때 로그가능도와 그 도함수는 다음 식이다.

$$
\begin{gathered}
\ell(p)=k\log p+(n-k)\log(1-p) \cr
\ell'(p)=\frac{k}{p}-\frac{n-k}{1-p}
\end{gathered}
$$

참값 $p$ 에서 $\mathbb E\lbrack k\rbrack=np$ 를 넣으면 $\mathbb E\lbrack \ell'(p)\rbrack=0$ 이다. 도함수가 평균적으로 $0$ 이므로 정보는 그 값이 아니라 흔들리는 폭에 있다. $\ell'(p)=k/(p(1-p))-n/(1-p)$ 로 정리하고 $\mathrm{Var}(k)=np(1-p)$ 를 넣으면 다음 분산이 나온다.

$$
\mathrm{Var}\big(\ell'(p)\big)=\frac{np(1-p)}{\big(p(1-p)\big)^2}=\frac{n}{p(1-p)}
$$

$p=0.5$ 에서 $4n$, $p=0.99$ 에서 약 $101n$ 이다. 이 값이 클수록 $k$ 가 조금 달라져도 도함수가 크게 달라지므로 $\ell$ 의 최대점 위치가 좁게 정해진다. 이 값의 역수 $p(1-p)/n$ 은 처음에 구한 $\hat p$ 의 분산과 같다. 로그가능도 도함수의 분산을 Fisher 정보라 부른다.

# 정의

## 점수함수와 Fisher 정보

모수 $\theta\in\Theta\subseteq\mathbb R^d$ 의 모형 $f(x;\theta)$ 에 대해 **점수함수(score function)** $s$ 와 **Fisher 정보** $I$ 를 다음 식으로 정의한다.

$$
\begin{gathered}
s(\theta;x)=\nabla_\theta\log f(x;\theta) \cr
I(\theta)=\mathbb E_\theta\big\lbrack s(\theta;X)\thinspace s(\theta;X)^{\mathsf T}\big\rbrack
\end{gathered}
$$

$s$ 는 로그가능도의 기울기이고, $I(\theta)$ 는 $d\times d$ 대칭 준양정부호 [행렬](matrices.md)이다. 아래 정칙 조건에서 $\mathbb E_\theta\lbrack s\rbrack=0$ 이므로 $I(\theta)$ 는 $s$ 의 [공분산](covariance.md)행렬과 같다.

동전 한 번 던지기 $f(x;p)=p^x(1-p)^{1-x}$, $x\in\lbrace 0,1\rbrace$ 에서 $s(p;x)=x/p-(1-x)/(1-p)$ 이다. $x=1$ 일 확률이 $p$ 이므로 Fisher 정보는 다음 값이다.

$$
I(p)=p\cdot p^{-2}+(1-p)(1-p)^{-2}=\frac{1}{p(1-p)}
$$

이 값은 $p=0.5$ 에서 $4$, $p=0.99$ 에서 약 $101$ 이다. 직관 절의 $n/(p(1-p))$ 는 이 값의 $n$ 배다.

## 정칙 조건

정의와 아래의 성질은 다음 조건들을 가정한다. 지지집합 $\lbrace x:f(x;\theta)\gt 0\rbrace$ 이 $\theta$ 에 의존하지 않고, $\theta$ 가 $\Theta$ 의 내부점이며, $\log f$ 가 $\theta$ 에 대해 두 번 미분가능하고 $\theta$ 에 대한 미분과 $x$ 에 대한 적분을 바꿀 수 있다. [균등분포](uniform-distribution.md) $\mathrm{Unif}(0,\theta)$ 처럼 지지집합이 모수에 의존하는 모형은 이 조건을 어기고 아래의 하한이 성립하지 않는다.

## 관측 정보와 구별하기

$\mathbb E_\theta$ 를 취하지 않은 $-\nabla_\theta^2\ell(\theta)$ 를 **관측 정보(observed information)** 라 하고, 최대가능도 추정값에서 계산한 $-\nabla^2\ell(\hat\theta)$ 를 **관측 Fisher 정보(observed Fisher information)** 라 한다. Fisher 정보는 기댓값을 취한 양이므로 자료에 의존하지 않는 $\theta$ 만의 함수다.

동전을 $100$ 번 던져 앞면이 $50$ 번 나오면 $-\ell''(p)=50/p^2+50/(1-p)^2$ 이고, $\hat p=0.5$ 에서 관측 Fisher 정보는 $200+200=400$ 이다. 이 값은 $p=0.5$ 의 Fisher 정보 $100\cdot 4$ 와 같다.

# 성질

## 정보 등식

정칙 조건 아래 Fisher 정보를 다음 등식으로도 계산할 수 있다.

$$
I(\theta)=-\thinspace\mathbb E_\theta\big\lbrack\nabla_\theta^2\log f(X;\theta)\big\rbrack
$$

증명은 $\int f(x;\theta)\thinspace dx=1$ 을 $\theta$ 로 두 번 미분하는 데서 시작한다. 한 번 미분하면 $\int\nabla f=0$ 이고 이것이 $\mathbb E\lbrack s\rbrack=0$ 이다. 두 번 미분한 $\int\nabla^2f=0$ 에 $\nabla^2f=f\thinspace(\nabla^2\log f+ss^{\mathsf T})$ 를 넣으면 두 항의 기댓값이 상쇄된다.

## 가법성

관측이 독립이고 같은 분포에서 나오면 표본 전체의 정보는 다음 등식처럼 $n$ 배다.

$$
I_n(\theta)=n\thinspace I(\theta)
$$

결합밀도의 로그가 합이 되어 점수함수가 독립인 항들의 합이고, 독립인 항의 공분산이 더해지기 때문이다. 독립이 아니면 성립하지 않으며, 상관이 있는 관측은 정보를 덜 준다.

## Cramér–Rao 하한

$\hat\theta$ 가 $\theta$ 의 불편추정량이면 공분산행렬에 다음 하한이 있다. 여기서 $A\succeq B$ 는 $A-B$ 가 준양정부호라는 뜻이다.

$$
\mathrm{Cov}(\hat\theta)\succeq I_n(\theta)^{-1}
$$

공분산은 참값 $\theta$ 아래에서 취한다. 증명은 불편성 $\mathbb E_\theta\lbrack\hat\theta\rbrack=\theta$ 를 $\theta$ 로 미분하는 데서 시작한다. 그러면 $\mathrm{Cov}(\hat\theta,s)=\mathrm I_d$ 가 나온다. 임의의 벡터 $a,b$ 에 [Cauchy–Schwarz 부등식](cauchy-schwarz.md)을 적용하면 다음 부등식이 나온다.

$$
(a^{\mathsf T}b)^2\le(a^{\mathsf T}\mathrm{Cov}(\hat\theta)a)(b^{\mathsf T}I_nb)
$$

여기서 $b=I_n^{-1}a$ 로 두면 결론이 된다.

등호는 점수함수가 $\hat\theta-\theta$ 의 상수배일 때, 곧 모형이 [지수족](exponential-families.md)이고 $\theta$ 가 [충분통계량](sufficient-statistics.md)의 평균이며 $\hat\theta$ 가 충분통계량의 표본평균일 때 성립한다[^1]. 동전의 $\hat p=k/n$ 은 분산이 $p(1-p)/n=I_n(p)^{-1}$ 이어서 하한과 같다.

## 재모수화

$\theta=h(\eta)$ 로 모수를 바꾸고 $J=\partial h/\partial\eta$ 를 [Jacobi 행렬](jacobian-matrix.md)이라 하면 정보가 다음 식으로 바뀐다.

$$
I_\eta(\eta)=J^{\mathsf T}I_\theta\big(h(\eta)\big)\thinspace J
$$

[연쇄법칙](chain-rule.md)으로 점수함수가 $J^{\mathsf T}s$ 로 바뀌고, 그 공분산을 취하면 이 식이 나온다. 동전에서 $p=e^{\eta}/(1+e^{\eta})$ 로 바꾸면 $J=p(1-p)$ 이므로 $I_\eta=p^2(1-p)^2/(p(1-p))=p(1-p)$ 다.

그러므로 Fisher 정보는 좌표에 의존한다. 반면 $\sqrt{\det I(\theta)}\thinspace d\theta$ 로 정의한 측도는 모수를 바꿔도 같고, 이것을 사전분포로 쓴 것이 Jeffreys 사전분포(Jeffreys prior)다([Bayes 추론](bayesian-inference.md)). 동전에서는 $\sqrt{I(p)}\propto p^{-1/2}(1-p)^{-1/2}$ 이므로 $\mathrm{Beta}(1/2,1/2)$ 다.

## KL divergence 의 2차 근사

$\delta$ 가 작으면 다음 근사가 성립한다.

$$
D_{\mathrm{KL}}\big(f(\cdot;\theta)\thinspace\Vert\thinspace f(\cdot;\theta+\delta)\big)=\frac12\delta^{\mathsf T}I(\theta)\delta+O(\Vert\delta\Vert^3)
$$

증명은 $\delta$ 에 대해 좌변을 Taylor 전개하는 데서 시작한다. 상수항은 $0$ 이고, 1차항은 $-\mathbb E\lbrack s\rbrack=0$ 이며, 2차항의 계수가 정보 등식으로 $I(\theta)$ 가 된다.

[KL divergence](kl-divergence.md)(Kullback–Leibler divergence)는 대칭이 아니지만 2차항은 대칭행렬 $I(\theta)$ 로 나온다. 각 점 $\theta$ 에 내적 $\langle u,v\rangle=u^{\mathsf T}I(\theta)v$ 를 주면 모수 공간 위의 [Riemann 계량](riemannian-metrics.md)이 되고, 이것을 Fisher–Rao 계량(Fisher–Rao metric)이라 한다. 재모수화 공식은 계량의 좌표 변환 규칙과 같다[^2].

# 활용

- [최대가능도 추정](maximum-likelihood.md)의 점근분산. 정칙 조건 아래 $\sqrt n(\hat\theta-\theta)$ 가 평균 $0$ 이고 공분산 $I(\theta)^{-1}$ 인 [정규분포](normal-distribution.md)로 수렴한다. 하한과 일치하므로 최대가능도 추정량이 점근적으로 효율적이다.
- [신뢰구간](confidence-intervals.md). 위의 점근분포에서 $\hat\theta\pm z_{\alpha/2}\sqrt{(nI(\hat\theta))^{-1}}$ 꼴의 Wald 구간(Wald interval)이 나온다. 분모에 관측 Fisher 정보를 넣는 변형도 쓴다.
- Fisher scoring. [Newton 법](newton-method.md)에서 로그가능도의 [Hessian](hessian.md) 을 $-I(\theta)$ 로 바꾼 반복이고, [일반화선형모형](generalized-linear-models.md)을 적합하는 반복가중최소제곱(iteratively reweighted least squares, IRLS)이 그 예다. 지수족의 자연모수에서는 Hessian 이 자료에 의존하지 않아 두 반복이 같다.
- 자연 경사법(natural gradient). 확률분포족 위의 최적화에서 걸음 방향을 $I(\theta)^{-1}\nabla$ 로 잡는다. 유클리드 거리 대신 Fisher–Rao 계량으로 보폭을 재는 방법이고, [신뢰영역 정책 최적화](trust-region-policy-optimization.md)의 KL 제약이 이 형태로 풀린다.
- 실험계획. 설계 $\xi$ 가 주는 정보행렬 $I(\theta;\xi)$ 의 [행렬식](determinants.md)을 최대화하는 것이 D 최적 설계(D-optimal design)이고, 특정 방향의 분산을 줄이려면 $a^{\mathsf T}I^{-1}a$ 를 최소화한다.

[^1]: Erich Lehmann and George Casella, *Theory of Point Estimation*, 2nd ed., Springer, 1998, Chapter 2. 정보 등식과 Cramér–Rao 하한, 등호 조건.
[^2]: Shun-ichi Amari and Hiroshi Nagaoka, *Methods of Information Geometry*, American Mathematical Society, 2000, Chapter 2. Fisher–Rao 계량과 재모수화 불변성.

# 연관 문서

## 선수지식

- [최대가능도 추정](maximum-likelihood.md)
- [KL divergence](kl-divergence.md)

## 더 알아보기

- [가능도비 검정](likelihood-ratio-test.md)
- [정보기하](information-geometry.md)
- [국소 점근 정규성](local-asymptotic-normality.md)

#statistics #probability #information_theory #machine_learning
