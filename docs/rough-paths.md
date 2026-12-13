# 거친 경로

# 개요

**거친 경로(rough path)** 는 경로 하나에 그 경로의 반복 적분을 덧붙인 대상이고, 미분할 수 없는 신호로 움직이는 미분방정식을 경로마다 풀게 해 준다. 평면 위의 경로가 반지름이 아주 작은 원을 빠르게 돌면 경로 자체는 원점에 거의 머물지만, 이 경로로 움직이는 미분방정식의 해는 원점에서 멀리 간다. 경로만 보고는 해가 정해지지 않는다. 거친 경로는 경로가 휩쓴 넓이에 해당하는 반복 적분을 함께 주어 해를 정하고, 해가 이 쌍에 연속으로 의존하게 한다.

# 직관

평면 위의 경로 $x^{(n)}(t)=\tfrac1n(\cos n^2t,\thinspace \sin n^2t)$ 를 본다. 반지름이 $1/n$ 이므로 $n\to\infty$ 에서 $x^{(n)}$ 은 원점에 머무는 경로로 고르게 수렴한다. 이 경로로 움직이는 방정식 $\dot y=x^1\dot x^2$ 를 $y(0)=0$ 에서 푼다.

$\dot x^2=n\cos n^2t$ 이므로 $\dot y=\cos^2n^2t$ 이고, 적분하면 다음이다.

$$
y^{(n)}(t)=\frac t2+\frac{\sin 2n^2t}{4n^2}
$$

$n\to\infty$ 에서 $y^{(n)}(t)\to t/2$ 다. 극한 경로는 상수이므로 그 경로로 푼 해는 $0$ 인데, 근사 경로로 푼 해는 $t/2$ 로 간다. 경로가 고르게 가까워져도 해가 가까워지지 않는다.

차이를 만든 것은 반복 적분 $\int_0^tx^1\thinspace dx^2$ 이다. 작은 원을 $n^2t/2\pi$ 바퀴 돌며 휩쓴 넓이가 쌓여 $t/2$ 가 되었고, 이 양은 경로의 위치가 아무리 작아도 남는다. 그래서 경로와 함께 반복 적분을 자료로 주고, 두 자료가 모두 가까울 때 해가 가깝다고 본다. [Brown 운동](brownian-motion.md)의 경로는 이 원처럼 짧은 시간에 많이 휘므로 같은 문제가 생긴다.

# 정의

## 반복 적분과 Chen 관계

매끄러운 경로 $x:\lbrack 0,T\rbrack\to\mathbb R^d$ 에 대해 $x_{s,t}=x_t-x_s$ 로 쓰고, 다음 행렬을 2단 반복 적분이라 한다.

$$
\mathbb X_{s,t}=\int_s^tx_{s,r}\otimes dx_r
$$

$(i,j)$ 성분은 $\int_s^t(x^i_r-x^i_s)\thinspace dx^j_r$ 다. 적분 구간을 $u$ 에서 나누면 다음 **Chen 관계(Chen's relation)** 가 나온다.

$$
\mathbb X_{s,t}=\mathbb X_{s,u}+\mathbb X_{u,t}+x_{s,u}\otimes x_{u,t}
$$

직관 절의 경로에서 $(1,2)$ 성분은 다음과 같다.

$$
\begin{aligned}
\mathbb X_{0,t}^{12}
&=\int_0^t(x^1_r-x^1_0)\thinspace dx^2_r\cr
&=\int_0^tx^1\thinspace dx^2-x^1_0\thinspace x^2_{0,t}
\end{aligned}
$$

둘째 항은 $1/n^2$ 정도로 작아 사라지므로 $n\to\infty$ 에서 $t/2$ 로 간다.

Chen 관계를 성분으로 보면, $s$ 에서 $t$ 까지의 반복 적분은 두 구간의 반복 적분에 앞 구간의 변위와 뒤 구간의 변위를 곱한 항을 더한 것이다. 뒤 구간에서는 $x_r-x_s=x_{s,u}+x_{u,r}$ 이므로 그 앞부분 $x_{s,u}$ 가 곱셈 항을 만든다.

## 거친 경로

$\tfrac13\lt\alpha\le\tfrac12$ 라 하자. 경로 $X:\lbrack 0,T\rbrack\to\mathbb R^d$ 와 행렬값 함수 $\mathbb X$ 의 쌍 $\mathbf X=(X,\mathbb X)$ 가 Chen 관계와 다음 크기 조건을 만족하면 **$\alpha$-Hölder 거친 경로($\alpha$-Hölder rough path)** 라 한다[^1][^3].

$$
\begin{aligned}
\vert X_{s,t}\vert&\le C\vert t-s\vert^\alpha\cr
\vert\mathbb X_{s,t}\vert&\le C\vert t-s\vert^{2\alpha}
\end{aligned}
$$

$\mathbb X$ 의 지수가 $2\alpha$ 인 것은, 매끄러운 경로에서 $\mathbb X_{s,t}$ 가 변위 두 개를 곱한 크기이기 때문이다.

$X$ 는 [Hölder 공간](holder-spaces.md)의 원소이고, $\mathbb X$ 는 $X$ 의 반복 적분 자리에 놓는 자료다. $X$ 가 매끄럽지 않으면 $\mathbb X$ 는 $X$ 에서 정해지지 않고 따로 준다.

두 거친 경로의 거리는 $X$ 의 차이와 $\mathbb X$ 의 차이를 각각 위 크기로 잰 값의 합이다. 직관 절의 경로 $x^{(n)}$ 과 그 반복 적분은 $\alpha\lt\tfrac12$ 일 때 이 거리로 수렴한다. 극한은 경로가 상수이고 $\mathbb X_{s,t}^{12}=-\mathbb X_{s,t}^{21}=(t-s)/2$ 인 거친 경로이고, 상수 경로에 $\mathbb X=0$ 을 붙인 거친 경로가 아니다.

## 거친 미분방정식

$f:\mathbb R^e\to\mathbb R^{e\times d}$ 가 매끄러울 때, 다음 국소 전개를 만족하는 $Y$ 를 $dY=f(Y)\thinspace d\mathbf X$ 의 해라 한다.

$$
Y_{s,t}=f(Y_s)X_{s,t}+Df(Y_s)f(Y_s)\thinspace\mathbb X_{s,t}+O(\vert t-s\vert^{3\alpha})
$$

이 식을 **거친 미분방정식(rough differential equation)** 이라 한다. 둘째 항이 $\mathbb X$ 를 쓰는 자리이고, $3\alpha\gt 1$ 이므로 나머지 항을 짧은 구간마다 더한 합이 $0$ 으로 간다.

# 성질

## Young 적분이 닿지 않는 곳

$X$ 와 $Y$ 가 지수의 합이 $1$ 보다 큰 Hölder 경로이면 Riemann 합 $\sum Y_sX_{s,t}$ 가 수렴하고, 이 극한을 Young 적분(Young integral)이라 한다. $X$ 의 지수가 $\tfrac12$ 보다 크면 $Y=X$ 로 둘 수 있으므로 반복 적분도 $X$ 에서 정해진다.

Brown 운동의 경로는 $\alpha\lt\tfrac12$ 에서만 Hölder 연속이므로 Young 적분이 쓰이지 않는다. 거친 경로는 $\mathbb X$ 를 덧붙여 이 경계를 $\alpha\gt\tfrac13$ 까지 내린다.

## Lyons 의 보편 극한 정리

정리. $f$ 가 세 번 연속 미분 가능하고 도함수가 유계이면, $dY=f(Y)\thinspace d\mathbf X$ 는 모든 초기값에서 해가 하나뿐이고, 해 $Y$ 는 거친 경로 $\mathbf X$ 에 대해 거친 경로 거리로 국소 Lipschitz 연속이다[^1].

해를 경로 $X$ 만의 함수로 보면 연속이 아니다. 직관 절의 예가 그것을 보인다. $\mathbb X$ 까지 함께 보면 연속이 된다.

## Brown 거친 경로

Brown 운동 $B$ 에는 반복 적분을 두 방법으로 붙인다.

$$
\begin{aligned}
\mathbb B_{s,t}^{\mathrm{It\hat o}}&=\int_s^tB_{s,r}\otimes dB_r\cr
\mathbb B_{s,t}^{\mathrm{Strat}}&=\mathbb B_{s,t}^{\mathrm{It\hat o}}+\tfrac12(t-s)I
\end{aligned}
$$

$I$ 는 단위행렬이다. 대각 성분에서 두 적분은 다음과 같다.

$$
\begin{aligned}
\mathrm{It\hat o}:&\quad\int_s^tB^i_{s,r}\thinspace dB^i_r=\frac12\bigl((B^i_{s,t})^2-(t-s)\bigr)\cr
\mathrm{Strat}:&\quad\int_s^tB^i_{s,r}\circ dB^i_r=\frac12(B^i_{s,t})^2
\end{aligned}
$$

Stratonovich 적분은 보통 미적분의 규칙을 따르고, 두 값은 $\frac12(t-s)$ 만큼 다르다.

앞의 적분은 [Itô 적분](ito-integral.md)이고 뒤의 것은 Stratonovich 적분이다. 둘 다 $\alpha\lt\tfrac12$ 인 모든 $\alpha$ 에 대해 거의 확실히 $\alpha$-Hölder 거친 경로다. 앞의 것으로 거친 미분방정식을 풀면 Itô 꼴 [확률미분방정식](stochastic-differential-equations.md)의 해가, 뒤의 것으로 풀면 Stratonovich 꼴의 해가 나온다[^3]. 두 반복 적분의 대칭 부분이 $\tfrac12(t-s)I$ 만큼 다르므로, 같은 경로라도 붙인 자료에 따라 해가 달라진다.

## Wong–Zakai 정리

Brown 운동을 꺾은선 $B^{(n)}$ 으로 근사하고 [상미분방정식](ordinary-differential-equations.md) $\dot Y=f(Y)\dot B^{(n)}$ 을 풀면, 해는 Stratonovich 꼴 확률미분방정식의 해로 수렴한다. 이것이 Wong–Zakai 정리(Wong–Zakai theorem)다[^4]. 거친 경로로는 두 단계로 증명된다. 꺾은선과 그 반복 적분이 거친 경로 거리로 $(B,\mathbb B^{\mathrm{Strat}})$ 에 수렴하고, 보편 극한 정리로 해가 따라 수렴한다.

# 활용

- 확률미분방정식을 경로마다 풀기. 해가 Brown 거친 경로의 연속함수이므로, 잡음의 표본 경로 하나를 고정하고 결정론적 방정식으로 푼다. [Zakai 방정식](zakai-equation.md)의 강건 형태처럼 해가 관측 경로에 연속으로 의존해야 하는 문제에 쓴다.
- 시계열의 특징량. 경로의 모든 단의 반복 적분을 모은 것을 [경로 서명](path-signatures.md)(path signature)이라 한다. 시간 재매개화에 무관하고 경로를 거의 결정하므로, 손글씨 획이나 금융 시계열을 분류하는 특징량으로 쓴다.
- 확률편미분방정식. 거친 경로의 국소 전개를 공간 변수까지 넓힌 Hairer 의 [정칙성 구조](regularity-structures.md)가 [KPZ 보편성류](kpz-universality.md)의 KPZ(Kardar–Parisi–Zhang) 방정식에 해를 준다[^5].

[^1]: T. J. Lyons, "Differential equations driven by rough signals", *Revista Matemática Iberoamericana* 14 (1998), 215–310.
[^3]: Peter K. Friz, Martin Hairer, *A Course on Rough Paths*, 2nd ed., Springer, 2020, 2–3 장과 9 장.
[^4]: E. Wong, M. Zakai, "On the convergence of ordinary integrals to stochastic integrals", *Annals of Mathematical Statistics* 36 (1965), 1560–1564.
[^5]: M. Hairer, "A theory of regularity structures", *Inventiones Mathematicae* 198 (2014), 269–504.

# 연관 문서

## 선수지식

- [Hölder 공간](holder-spaces.md)
- [확률미분방정식](stochastic-differential-equations.md)

## 더 알아보기

- [경로 서명](path-signatures.md)
- [정칙성 구조](regularity-structures.md)

#probability #analysis
