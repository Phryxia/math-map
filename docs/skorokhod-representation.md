# Skorokhod 표현정리

# 개요

**Skorokhod 표현정리(Skorokhod representation theorem)** 는 분포가 점점 가까워지는 확률변수들을, 분포를 바꾸지 않고 값 자체가 수렴하는 확률변수들로 바꿔 놓을 수 있다는 정리다. $1/n,2/n,\dots,1$ 가운데 하나를 고르게 뽑은 값 $X_n$ 의 분포는 $n$ 이 커질수록 $\lbrack 0,1\rbrack$ 의 [균등분포](uniform-distribution.md)에 다가간다. $X_n$ 들은 각자 따로 뽑은 값이어서 그 값이 어떤 수로 다가간다고 말할 수 없고, 값의 수렴을 가정하는 정리를 쓸 수 없다. Skorokhod 표현정리는 $\lbrack 0,1\rbrack$ 에서 뽑은 수 하나 $U$ 로 $X_n$ 과 분포가 같은 $Y_n$ 을 모두 만들어 $Y_n$ 의 값이 실제로 수렴하게 한다.

# 직관

$X_n$ 이 $X$ 로 분포 수렴([약수렴](weak-convergence.md))할 때 $\mathbb E\lbrack X_n^2\rbrack$ 의 극한을 알아내려고 한다. 분포 수렴의 정의는 유계 [연속함수](continuity.md) $f$ 에 대한 $\mathbb E\lbrack f(X_n)\rbrack\to\mathbb E\lbrack f(X)\rbrack$ 이고 $f(x)=x^2$ 는 유계가 아니므로 정의에서 나오는 것이 없다. $X_n(\omega)\to X(\omega)$ 가 거의 모든 $\omega$ 에서 성립하면 [Fatou 보조정리](fatou-lemma.md)가 곧바로 $\mathbb E\lbrack X^2\rbrack\le\liminf_n\mathbb E\lbrack X_n^2\rbrack$ 를 주는데, 분포 수렴은 표본점마다의 값을 비교하지 않으므로 이 경로가 막힌다.

분포를 바꾸지 않는 한 [확률변수](random-variables.md)는 다시 만들어도 된다. $\mu_n$ 을 $1/n,\thinspace 2/n,\dots,\thinspace 1$ 에 균등한 분포, $\mu$ 를 $\lbrack 0,1\rbrack$ 위 균등분포라 하자. $U$ 를 $(0,1\rbrack$ 위 균등분포에서 한 번 뽑아 $Y_n=\lceil nU\rceil/n$ 과 $Y=U$ 로 둔다. $U$ 가 구간 $((k-1)/n,k/n\rbrack$ 에 들 확률이 $1/n$ 이고 그때 $Y_n=k/n$ 이므로, $Y_n$ 의 분포는 $\mu_n$ 이다. $Y$ 의 분포는 $\mu$ 다.

올림은 $1$ 보다 적게 올리므로 두 값의 차는 다음과 같이 눌린다.

$$
\begin{aligned}
0\le Y_n-Y
&=\frac{\lceil nU\rceil-nU}{n}\cr
&\lt\frac1n
\end{aligned}
$$

그래서 모든 표본점에서 $Y_n\to Y$ 다. 모든 $n$ 에 같은 $U$ 를 쓴 것이 점마다의 수렴을 만든다. $Y_n^2\to Y^2$ 도 점마다 성립하므로, 첫 문단의 Fatou 보조정리를 이 $Y_n$ 에 쓸 수 있다.

# 정의

## Skorokhod 표현

[거리 공간](metric-spaces.md) $S$ 위의 확률측도열 $\mu_n$ 과 확률측도 $\mu$ 에 대해, 확률공간 $(\Omega,\mathcal F,P)$ 와 그 위의 $S$ 값 확률변수 $Y_n,Y$ 가 다음 셋을 만족하면 $(Y_n,Y)$ 를 $(\mu_n,\mu)$ 의 **Skorokhod 표현(Skorokhod representation)** 이라 한다.

$$
\begin{aligned}
&Y_n\sim\mu_n\cr
&Y\sim\mu\cr
&P\bigl(\lim_n Y_n=Y\bigr)=1
\end{aligned}
$$

세 조건은 주변분포를 지정하고 수렴을 요구한다. 주변분포만 맞추는 쌍이 [결합](coupling.md)이고, Skorokhod 표현은 거의 확실한 수렴을 추가로 만족하는 결합이다. 직관 절의 $Y_n=\lceil nU\rceil/n$ 과 $Y=U$ 가 그 예다.

## 분위수 함수

[실수](real-numbers.md) 위 분포함수 $F$ 의 **분위수 함수(quantile function)** 는 $u\in(0,1)$ 에서 다음이다.

$$
F^{-1}(u)=\inf\lbrace x\in\mathbb R: F(x)\ge u\rbrace
$$

누적 확률이 처음으로 $u$ 에 닿는 자리다. $F$ 가 평평한 구간이나 뛰는 점이 있어도 정의된다.

평균 $1$ 인 [지수분포](exponential-distribution.md)에서 $F(x)=1-e^{-x}$ 이므로 $F^{-1}(u)=-\log(1-u)$ 이다. 직관 절의 $\mu_n$ 에서는 $F^{-1}(u)=\lceil nu\rceil/n$ 이다.

# 성질

## 분위수 변환

$F$ 가 연속이고 증가하면 [분위수](quantiles.md) 함수는 역함수와 같다. 일반적으로도 $U$ 가 $(0,1)$ 위 균등분포이면 $F^{-1}(U)$ 의 분포함수가 $F$ 다.

$F$ 가 오른쪽 연속이고 증가하므로, 정의에서 $F^{-1}(u)\le x$ 와 $u\le F(x)$ 가 동치다. 그래서 다음이 나온다.

$$
\begin{aligned}
P\bigl(F^{-1}(U)\le x\bigr)
&=P\bigl(U\le F(x)\bigr)\cr
&=F(x)
\end{aligned}
$$

## 실수 위의 구성

$\mathbb R$ 위에서 $\mu_n\Rightarrow\mu$ 이면 $(\mu_n,\mu)$ 의 Skorokhod 표현이 존재한다.

$\Omega=(0,1)$ 에 Lebesgue 측도를 주고 $Y_n=F_n^{-1}(U)$ , $Y=F^{-1}(U)$ 로 둔다. 여기서 $U(\omega)=\omega$ 이고 $F_n,F$ 는 $\mu_n,\mu$ 의 분포함수다. 분위수 함수의 성질로 주변분포가 맞는다.

수렴을 보이는 것이 증명의 요지다. $F^{-1}$ 이 $u$ 에서 연속이면 $F_n^{-1}(u)\to F^{-1}(u)$ 다. $\varepsilon\gt 0$ 에 대해 $F$ 의 연속점 $a$, $b$ 를 다음처럼 고른다. $F$ 의 불연속점은 셀 수 있으므로 이런 점은 늘 있다.

$$
F^{-1}(u)-\varepsilon\lt a\lt F^{-1}(u)\lt b\lt F^{-1}(u)+\varepsilon
$$

$a$ 가 $F^{-1}(u)$ 보다 작으므로 $F(a)\lt u$ 다. $F^{-1}$ 이 $u$ 에서 연속이라 $u$ 보다 조금 큰 $u'$ 에서도 $F^{-1}(u')\lt b$ 이고, 그래서 $F(b)\ge u'\gt u$ 다. $\mu_n\Rightarrow\mu$ 는 연속점에서 $F_n\to F$ 를 주므로, 충분히 큰 $n$ 에서 $F_n(a)\lt u\lt F_n(b)$ 이다. 앞 절의 동치로 이것은 $a\lt F_n^{-1}(u)\le b$ 를 뜻하고, $F_n^{-1}(u)$ 가 $F^{-1}(u)$ 에서 $\varepsilon$ 안에 든다.

$F^{-1}$ 은 단조이므로 불연속점이 셀 수 있고 Lebesgue 측도가 $0$ 이다. 따라서 거의 모든 $u$ 에서 수렴한다.

## Polish 공간으로의 확장

$S$ 가 [Polish 공간](polish-spaces.md)이고 $\mu_n\Rightarrow\mu$ 이면 $(\mu_n,\mu)$ 의 Skorokhod 표현이 존재한다.[^1]

증명은 $S$ 를 지름이 작은 Borel 조각으로 유한 분할하고 조각마다 질량을 맞추는 사상을 세워 $\lbrack 0,1\rbrack$ 위 균등분포에서 두 변수를 함께 뽑는 것이다. 분할을 가늘게 하는 열을 따라 구성을 정교화하면 극한에서 거의 확실한 수렴이 나온다. 실수 경우의 분위수 함수가 하던 일을 분할과 질량 배분이 대신한다.

## 원래 열과의 관계

표현은 원래 확률변수열 $X_n$ 과 같은 분포만 공유하고 표본점 대응은 다르다. $X_n$ 자체가 거의 확실히 수렴한다는 결론은 나오지 않는다. 독립인 $X_n$ 을 균등분포에서 뽑으면 $X_n$ 은 어느 점에서도 수렴하지 않지만 $\mu_n$ 은 상수열이므로 표현은 $Y_n=Y$ 로 잡힌다.

표현도 유일하지 않다. 실수 위에서 분위수 결합 외에 다른 구성이 있고, 분포만 맞추면 되므로 측도보존 변환으로 자유롭게 바꿀 수 있다.

# 활용

## 연속사상 정리

$g$ 가 $\mu$ 거의 어디서나 연속이면 $X_n\xrightarrow{d}X$ 에서 $g(X_n)\xrightarrow{d}g(X)$ 가 따라온다. 표현 $Y_n\to Y$ 를 잡으면 $Y$ 가 $g$ 의 연속점에 거의 확실히 들어가므로 $g(Y_n)\to g(Y)$ 가 거의 확실하고, 거의 확실한 수렴이 분포 수렴을 함의한다. 분포 수준에서 직접 다루면 $g$ 의 불연속점 집합을 유계 연속함수로 처리해야 한다.

## 기댓값의 수렴

Fatou 보조정리를 표현에 적용하면 $\mathbb E\lbrack h(X)\rbrack\le\liminf_n\mathbb E\lbrack h(X_n)\rbrack$ 가 하반연속인 비음 $h$ 에 대해 성립한다. [균등적분가능성](uniform-integrability.md)을 더하면 [지배 수렴 정리](dominated-convergence.md)가 적용되어 등호가 되고, 이것이 약수렴에서 적률의 수렴을 얻는 표준 경로다.

## 거리의 수렴 판정

$\lbrack 0,1\rbrack$ 에 값을 갖는 분포열의 Wasserstein 거리 $W_p(\mu_n,\mu)$ 가 $0$ 으로 가는지 보는 데 표현을 쓴다. 값이 $\lbrack0,1\rbrack$ 에 있으므로 $\vert Y_n-Y\vert^p\le1$ 이고, $Y_n\to Y$ 가 거의 확실하면 지배 수렴 정리로 $\mathbb E\lbrack\vert Y_n-Y\vert^p\rbrack\to 0$ 이다. $(Y_n,Y)$ 는 $\mu_n$ 과 $\mu$ 의 결합이므로, 이 기댓값이 [최적 수송](optimal-transport.md) 비용 $W_p(\mu_n,\mu)^p$ 의 상한이 된다.

[^1]: Dudley, *Real Analysis and Probability*, 2nd ed., Theorem 11.7.2 — 가분 거리 공간에서의 표현 구성.

# 연관 문서

## 선수지식

- [약수렴](weak-convergence.md)
- [결합](coupling.md)

## 더 알아보기

아직 연결한 문서가 없다.

#probability #measure_theory #statistics
