# 로그 Sobolev 부등식

# 개요

**로그 Sobolev 부등식(logarithmic Sobolev inequality)** 은 함수의 엔트로피를 기울기의 크기로 누르는 부등식이다. 표준 [정규분포](normal-distribution.md)를 따르는 $X$ 의 절댓값이 $3$ 이상일 확률은 약 $0.0027$ 인데, 분산이 $1$ 이라는 것만 쓰면 [Chebyshev 부등식](chebyshev-inequality.md)이 주는 상한은 $1/9$ 다. 분산 대신 엔트로피를 기울기로 누르면 $X$ 의 매끄러운 함수가 평균에서 $t$ 이상 벗어날 확률이 $e^{-t^2/2}$ 이하라는 상한이 나온다. $t=3$ 이면 이 상한은 약 $0.011$ 이다.

# 직관

표준 정규분포를 $\gamma$ 라 하면 $\mathrm{Var}(X)=1$ 이다. [Poincaré 부등식](poincare-inequality.md)의 Gauss 측도 판본은 $f$ 의 분산이 $f'$ 의 제곱의 평균 이하라고 한다.

$$
\mathrm{Var_\gamma}(f)\le\int\vert f'\vert^2\thinspace d\gamma
$$

분산만 알면 꼬리 확률은 분산을 $t^2$ 으로 나눈 값으로밖에 누르지 못한다. 꼬리를 $e^{-t^2/2}$ 꼴로 누르려면 $\mathbb E\thinspace e^{\lambda X}$ 를 알아야 하고, 이 값은 분산이 아닌 다른 양으로 다룬다.

그 양은 음이 아닌 함수 $g$ 에 대해 $g\log g$ 의 평균에서 평균의 $\log$ 를 곱한 값을 뺀 것이다. $g=e^{\lambda X}$ 로 계산해 보자. 정규분포의 적률생성함수와 [부분적분](integration-by-parts.md)으로 다음 두 값을 얻는다.

$$
\begin{aligned}
\mathbb Eg&=e^{\lambda^2/2}\cr
\mathbb E\lbrack Xe^{\lambda X}\rbrack&=\lambda e^{\lambda^2/2}
\end{aligned}
$$

$\log g=\lambda X$ 이므로 $g\log g$ 의 평균은 둘째 값에 $\lambda$ 를 곱한 것이다. 두 항을 빼면 다음과 같다.

$$
\begin{aligned}
\mathbb E\lbrack g\log g\rbrack-\mathbb Eg\log\mathbb Eg&=\lambda^2e^{\lambda^2/2}-\frac{\lambda^2}2e^{\lambda^2/2}\cr
&=\frac{\lambda^2}2e^{\lambda^2/2}
\end{aligned}
$$

이번에는 $g=f^2$ 으로 써서 $f=e^{\lambda X/2}$ 로 둔다. $f'$ 은 $f$ 에 $\lambda/2$ 를 곱한 것이므로 다음이 나온다.

$$
\begin{aligned}
2\thinspace\mathbb E\lbrack f'^2\rbrack&=2\cdot\frac{\lambda^2}4\thinspace\mathbb E\thinspace e^{\lambda X}\cr
&=\frac{\lambda^2}2e^{\lambda^2/2}
\end{aligned}
$$

앞의 값과 같다. Gross 는 모든 매끄러운 $f$ 에서 앞의 양이 $2\thinspace\mathbb E\lbrack f'^2\rbrack$ 이하임을 보였고, [지수함수](exponential-function.md)는 그 부등식의 등호 경우다.

부등식의 왼쪽에 $e^{\lambda F}$ 를 넣으면 $H(\lambda)=\mathbb E\thinspace e^{\lambda F}$ 의 미분이 들어간 부등식이 나온다. 이것을 $\lambda$ 에 대해 적분하면 $H$ 를 위에서 누르는 식이 나오고, Chernoff 기법이 꼬리 확률 $e^{-t^2/2}$ 를 준다. 이 계산은 성질 절의 Herbst 논법이다.

# 정의

## 엔트로피 범함수

$\mu$ 가 확률측도이고 $g\ge 0$ 이 $\int g\log(1+g)\thinspace d\mu\lt\infty$ 를 만족한다고 한다. $g$ 의 $\mu$ 에 대한 **엔트로피(entropy)** 는 다음이다.

$$
\mathrm{Ent_\mu}(g)=\int g\log g\thinspace d\mu-\Bigl(\int g\thinspace d\mu\Bigr)\log\Bigl(\int g\thinspace d\mu\Bigr)
$$

$t\mapsto t\log t$ 가 볼록이므로 [Jensen 부등식](jensen-inequality.md)으로 $\mathrm{Ent_\mu}(g)\ge 0$ 이다. $\int g\thinspace d\mu=1$ 이면 $\mathrm{Ent_\mu}(g)$ 는 밀도가 $g$ 인 확률측도 $\nu=g\mu$ 의 [KL divergence](kl-divergence.md)(Kullback–Leibler divergence) $D(\nu\Vert\mu)$ 와 같다. 직관 절에서 계산한 것은 $g=e^{\lambda X}$ 의 $\mathrm{Ent_\gamma}(g)$ 다.

## 로그 Sobolev 부등식

$\mathbb R^n$ 위의 확률측도 $\mu$ 가 상수 $C\gt 0$ 의 로그 Sobolev 부등식을 만족한다는 것은 모든 매끄러운 $f$ 에 대해 다음이 성립한다는 것이다.

$$
\mathrm{Ent_\mu}(f^2)\le 2C\int\vert\nabla f\vert^2d\mu
$$

이런 $C$ 가운데 가장 작은 것을 $\mu$ 의 로그 Sobolev 상수라 한다. 표준 정규분포에서는 $C=1$ 이 최적이다. 직관 절의 $f=e^{\lambda x/2}$ 에서 양변이 모두 같은 값이 되므로 $C$ 를 $1$ 보다 작게 잡을 수 없다.

## Gauss 로그 Sobolev 부등식

$\mathbb R^n$ 의 표준 정규분포 $\gamma_n$ 은 상수 $C=1$ 의 로그 Sobolev 부등식을 만족한다[^1]. 엔트로피를 풀어 쓰면 다음과 같다.

$$
\begin{aligned}
&\int f^2\log f^2\thinspace d\gamma_n\cr
&-\int f^2d\gamma_n\log\int f^2d\gamma_n\cr
&\le 2\int\vert\nabla f\vert^2d\gamma_n
\end{aligned}
$$

상수는 차원 $n$ 에 의존하지 않는다.

## 두 점 공간

$\lbrace -1,1\rbrace$ 위의 [균등분포](uniform-distribution.md) $\mu$ 와 $f(1)=a$, $f(-1)=b$ 에 대해 다음이 성립한다[^1].

$$
\mathrm{Ent_\mu}(f^2)\le\frac{(a-b)^2}{2}
$$

$a=1$, $b=0$ 이면 $f^2$ 의 평균이 1/2 이고 $f^2\log f^2$ 은 두 점에서 모두 $0$ 이다. 그래서 왼쪽은 $-(1/2)\log(1/2)$, 곧 약 $0.347$ 이고 오른쪽은 $0.5$ 다. 두 점 사이의 기울기를 $(a-b)/2$ 로 보면 오른쪽은 그 제곱의 두 배이므로, 이 부등식은 상수 $C=1$ 의 이산 판본이다. Gross 는 이 부등식을 곱공간으로 옮기고 [중심극한정리](central-limit-theorem.md)로 Gauss 판본을 얻었다.

# 성질

## Poincaré 부등식의 함의

상수 $C$ 의 로그 Sobolev 부등식은 상수 $C$ 의 Poincaré 부등식을 함의한다.

$$
\mathrm{Var_\mu}(g)\le C\int\vert\nabla g\vert^2d\mu
$$

증명의 요지. $f=1+\varepsilon g$ 를 넣고 $\varepsilon$ 에 대해 전개하면 왼쪽과 오른쪽이 다음과 같다.

$$
\begin{aligned}
\mathrm{Ent_\mu}(f^2)&=2\varepsilon^2\mathrm{Var_\mu}(g)+o(\varepsilon^2)\cr
2C\int\vert\nabla f\vert^2d\mu&=2C\varepsilon^2\int\vert\nabla g\vert^2d\mu
\end{aligned}
$$

$\varepsilon^2$ 으로 나누고 $\varepsilon\to 0$ 으로 보낸다.

역은 성립하지 않는다. 밀도가 $e^{-\vert x\vert}/2$ 인 Laplace 분포는 상수 $4$ 의 Poincaré 부등식을 만족한다. 그런데 $P(X\gt t)=e^{-t}/2$ 이라서 꼬리가 $e^{-t}$ 꼴로만 줄고, 아래 Herbst 논법이 주는 꼬리 $e^{-t^2/(2C)}$ 를 어떤 $C$ 로도 만족하지 못한다.

## Herbst 논법

$\mu$ 가 상수 $C$ 의 로그 Sobolev 부등식을 만족하고 $F$ 가 1-Lipschitz 이면 모든 $t\gt 0$ 에서 다음이 성립한다[^2].

$$
\mu\bigl(F-\textstyle\int F\thinspace d\mu\ge t\bigr)\le e^{-t^2/(2C)}
$$

증명의 요지. $H(\lambda)=\int e^{\lambda F}d\mu$ 라 하면 엔트로피를 $H$ 와 그 미분으로 쓸 수 있다.

$$
\mathrm{Ent_\mu}(e^{\lambda F})=\lambda H'(\lambda)-H\log H
$$

$f=e^{\lambda F/2}$ 로 두면 $F$ 가 1-Lipschitz 이므로 $\vert\nabla f\vert^2$ 이 $\lambda^2e^{\lambda F}/4$ 이하다. 이것을 로그 Sobolev 부등식에 넣는다.

$$
\lambda H'-H\log H\le 2C\cdot\frac{\lambda^2}4H=\frac{C\lambda^2}2H
$$

양변을 $\lambda^2H$ 로 나누면 왼쪽이 $\log H$ 를 $\lambda$ 로 나눈 것의 미분이 된다.

$$
\frac{d}{d\lambda}\Bigl(\frac1\lambda\log H\Bigr)\le\frac C2
$$

$\lambda\to 0$ 에서 $\log H$ 를 $\lambda$ 로 나눈 값은 $\int F\thinspace d\mu$ 로 가므로, $0$ 부터 적분하면 다음을 얻는다.

$$
H(\lambda)\le\exp\Bigl(\lambda\int F\thinspace d\mu+\frac{C\lambda^2}2\Bigr)
$$

[Markov 부등식](markov-inequality.md)을 $e^{\lambda(F-\int F)}$ 에 쓰면 꼬리가 $e^{-\lambda t+C\lambda^2/2}$ 이하이고, 이 지수를 가장 작게 하는 $\lambda=t/C$ 를 넣으면 $e^{-t^2/(2C)}$ 이다.

Gauss 측도에서는 $C=1$ 이므로 1-Lipschitz 함수가 평균에서 $t$ 이상 벗어날 확률이 차원과 무관하게 $e^{-t^2/2}$ 이하다.

## 텐서화

$\mu_1,\dots,\mu_n$ 이 각각 상수 $C_i$ 의 로그 Sobolev 부등식을 만족하면 [곱측도](product-measure.md) $\mu_1\otimes\cdots\otimes\mu_n$ 은 상수 $\max_iC_i$ 의 로그 Sobolev 부등식을 만족한다[^2]. 증명은 엔트로피의 부분가법성(subadditivity)이다.

$$
\mathrm{Ent_\mu}(g)\le\sum_i\int\mathrm{Ent_{\mu_i}}(g)\thinspace d\mu
$$

오른쪽의 $i$ 번째 항은 $i$ 번째 좌표 이외를 고정하고 그 좌표의 측도로 잰 엔트로피다. 각 항에 좌표마다의 부등식을 쓰고 더하면 기울기의 각 성분 제곱이 더해져 $\vert\nabla g\vert^2$ 이 된다. 상수가 $n$ 에 의존하지 않는 Gauss 판본은 일차원 판본에서 이것으로 나온다.

## Bakry–Émery 판정

$\mu$ 의 밀도가 $e^{-V}$ 에 비례하고 모든 점에서 [Hessian 행렬](hessian.md)이 $\nabla^2V\succeq\rho I$ ($\rho\gt 0$) 이면 $\mu$ 는 상수 $1/\rho$ 의 로그 Sobolev 부등식을 만족한다. 이것이 **Bakry–Émery 판정(Bakry–Émery criterion)** 이다[^2]. 표준 정규분포는 $V(x)=\vert x\vert^2/2$ 이고 $\nabla^2V=I$ 이므로 $\rho=1$, $C=1$ 이다.

## 유계 섭동

$\mu$ 가 상수 $C$ 의 로그 Sobolev 부등식을 만족하고 $\nu$ 가 $\mu$ 에 $e^{-W}$ 를 곱해 정규화한 측도라 하자. $W$ 가 유계이면 $\nu$ 는 상수 $Ce^{\sup W-\inf W}$ 의 로그 Sobolev 부등식을 만족한다. 이것이 **Holley–Stroock 섭동 보조정리(Holley–Stroock perturbation lemma)** 다[^2]. 강볼록이 아닌 $V$ 도 강볼록 $V_0$ 와의 차가 유계이면 이것으로 다룬다.

## 초축약성

[Ornstein–Uhlenbeck 과정](ornstein-uhlenbeck-process.md)의 반군은 다음이다. $Z$ 는 표준 정규 벡터다.

$$
P_tf(x)=\mathbb E\thinspace f\bigl(e^{-t}x+\sqrt{1-e^{-2t}}\thinspace Z\bigr)
$$

$1\lt p\lt q\lt\infty$ 이고 $q-1\le e^{2t}(p-1)$ 이면 $P_t$ 는 $L^p$ 노름을 $L^q$ 노름으로 키우지 않는다.

$$
\Vert P_tf\Vert_{L^q(\gamma_n)}\le\Vert f\Vert_{L^p(\gamma_n)}
$$

이 성질을 [초축약성](hypercontractivity.md)이라 하고, Gauss 로그 Sobolev 부등식과 동치다[^1]. 부등식에서 초축약성으로 가는 증명은 $q(t)=1+e^{2t}(p-1)$ 로 놓고 $P_tf$ 의 $L^{q(t)}$ 노름의 로그를 $t$ 로 미분하는 것이고, 그 미분에 엔트로피와 $\int\vert\nabla f\vert^2$ 가 나타난다.

## 엔트로피의 지수 감소

$V$ 에 대한 다음 [확률미분방정식](stochastic-differential-equations.md)에서 $X_t$ 의 분포를 $p_t$, 정상분포를 $\mu\propto e^{-V}$ 라 한다.

$$
dX_t=-\nabla V(X_t)\thinspace dt+\sqrt2\thinspace dB_t
$$

$\mu$ 가 상수 $C$ 의 로그 Sobolev 부등식을 만족하면 다음이 성립한다.

$$
D(p_t\Vert\mu)\le e^{-2t/C}D(p_0\Vert\mu)
$$

증명의 요지. KL divergence 의 시간 미분은 Fisher 정보 $I$ 의 부호를 바꾼 것이다.

$$
\frac{d}{dt}D(p_t\Vert\mu)=-I,\qquad I=\int\Bigl\vert\nabla\log\frac{p_t}{\mu}\Bigr\vert^2dp_t
$$

로그 Sobolev 부등식에 $f^2=p_t/\mu$ 를 넣으면 $\int\vert\nabla f\vert^2d\mu$ 가 $I/4$ 이므로 다음이 나온다.

$$
D(p_t\Vert\mu)=\mathrm{Ent_\mu}(f^2)\le\frac C2I
$$

그래서 $D'\le-(2/C)D$ 이고, 이 미분부등식을 풀면 위 지수 감소가 나온다.

# 활용

- [집중부등식](concentration-inequalities.md)의 엔트로피 방법(entropy method)이 Herbst 논법이다. Gauss 측도 위 Lipschitz 함수의 꼬리, 곱측도 위 함수의 꼬리를 이 부등식과 텐서화로 얻는다.
- [Fokker–Planck 방정식](fokker-planck.md)의 해가 정상분포로 가는 속도와 [Langevin 동역학](langevin-dynamics.md)으로 표본을 뽑을 때의 수렴 속도를 엔트로피의 지수 감소로 잰다.
- [Wasserstein 기울기 흐름](wasserstein-gradient-flow.md)에서 로그 Sobolev 부등식은 [Talagrand 수송 부등식](talagrand-transport-inequality.md) $W_2(\nu,\mu)^2\le 2C\thinspace D(\nu\Vert\mu)$ 를 함의한다. 이것이 Otto–Villani 정리(Otto–Villani theorem)다.
- [부울 함수의 Fourier 해석](boolean-fourier.md)의 초축약성은 두 점 공간 판본을 텐서화한 것이고, [Kahn–Kalai–Linial 정리](kkl-theorem.md)의 증명에 쓰인다.

[^1]: Leonard Gross, "Logarithmic Sobolev inequalities", *American Journal of Mathematics* 97 (1975), 1061–1083.
[^2]: Dominique Bakry, Ivan Gentil, Michel Ledoux, *Analysis and Geometry of Markov Diffusion Operators*, Springer, 2014, 5 장. Herbst 논법과 텐서화는 Michel Ledoux, *The Concentration of Measure Phenomenon*, American Mathematical Society, 2001, 5 장에도 있다.

# 연관 문서

## 선수지식

- [Poincaré 부등식](poincare-inequality.md)
- [KL divergence](kl-divergence.md)

## 더 알아보기

- [초축약성](hypercontractivity.md)
- [Talagrand 수송 부등식](talagrand-transport-inequality.md)

#probability #analysis #information_theory
