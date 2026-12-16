# 영향함수

# 개요

**영향함수(influence function)** 는 자료에 관측값 하나를 더했을 때 추정값이 얼마나 움직이는지를, 더한 값의 함수로 적은 것이다. 측정값 $2, 4, 6$ 에 잘못 적힌 값 $100$ 이 하나 섞이면 평균은 $4$ 에서 $28$ 로 뛰지만 중앙값은 $4$ 에서 $5$ 로만 움직인다. 영향함수는 이 차이를 더한 값 $x$ 의 함수로 그려, 평균의 영향은 $x$ 에 비례해 끝없이 커지고 중앙값의 영향은 일정한 값에서 멈춘다는 것을 보인다.

# 직관

측정값 $2, 4, 6$ 의 평균과 중앙값은 둘 다 $4$ 다. 넷째 값 $x$ 를 더하면 평균은 $(12+x)/4$ 가 되어 $(x-4)/4$ 만큼 움직인다. 표본 크기가 클수록 한 점의 몫이 작아지므로, 움직인 양에 새 표본 크기 $4$ 를 곱해 $x-4$ 로 견준다. 이 값은 $x$ 가 커지는 만큼 끝없이 커진다.

중앙값은 네 값의 가운데 둘의 평균이다. $x\le 2$ 이면 $2, 4$ 가 가운데여서 $3$ 이고, $x\ge 6$ 이면 $4, 6$ 이 가운데여서 $5$ 이며, 그 사이에서는 $(4+x)/2$ 다. 움직인 양에 $4$ 를 곱하면 $-4$ 와 $4$ 사이에 머문다. $x=100$ 이어도 $x=7$ 일 때와 같다.

![가로축이 더한 값 x, 세로축이 움직인 양에 4 를 곱한 값인 그림. 평균의 곡선은 x−4 인 직선이고, 중앙값의 곡선은 x 가 2 이하에서 −4, 6 이상에서 4 이며 그 사이를 직선으로 잇는다](figures/influence-function-mean-median.svg)

그림에서 평균의 직선은 위아래로 끝없이 뻗고 중앙값의 꺾은선은 $-4$ 와 $4$ 에서 평평해진다. 표본 대신 분포에 아주 작은 비율의 점 $x$ 를 섞고 그 비율로 나누면 이 곡선의 극한이 나오고, 그것이 영향함수다.

# 정의

## 통계적 범함수

분포 $F$ 에 실수를 주는 함수 $T$ 를 **통계적 범함수(statistical functional)** 라 한다. 평균은 $T(F)=\int x\thinspace dF(x)$ 이고, 중앙값은 $F(m)=1/2$ 인 $m$ 이다. 표본 $X_1,\dots,X_n$ 의 경험분포 $F_n$ 에 $T$ 를 넣은 $T(F_n)$ 이 추정량이다. 직관 절의 표본평균과 표본 중앙값이 그렇다.

## 영향함수

점 $x$ 에 질량 $1$ 을 둔 분포를 $\delta_x$ 로 쓴다. $F$ 에 대한 $T$ 의 **영향함수** 는 다음 극한이다[^1].

$$
\mathrm{IF}(x;T,F)=\lim_{\varepsilon\to 0^+}\frac{T\bigl((1-\varepsilon)F+\varepsilon\delta_x\bigr)-T(F)}{\varepsilon}
$$

평균이 $\mu$ 인 $F$ 에서 섞은 분포의 평균은 $(1-\varepsilon)\mu+\varepsilon x$ 이므로, 평균의 영향함수는 $x-\mu$ 다. 직관 절의 $x-4$ 가 $\mu=4$ 인 경우다.

## 민감도 곡선

표본에 점 $x$ 하나를 더한 뒤의 변화에 표본 크기를 곱한 다음 값을 **민감도 곡선(sensitivity curve)** 이라 한다.

$$
\mathrm{SC_n}(x)=(n+1)\bigl(T_{n+1}(X_1,\dots,X_n,x)-T_n(X_1,\dots,X_n)\bigr)
$$

$\varepsilon=1/(n+1)$, $F=F_n$ 으로 둔 영향함수의 차분 근사다. 직관 절의 그림이 $n=3$ 의 민감도 곡선이다.

## 총오차 민감도

$\gamma^\ast=\sup_x\vert\mathrm{IF}(x;T,F)\vert$ 를 **총오차 민감도(gross-error sensitivity)** 라 한다. 평균은 $\gamma^\ast=\infty$ 이고, 밀도 $f$ 가 중앙값 $m$ 에서 양수이면 중앙값은 $\gamma^\ast=1/(2f(m))$ 이다.

# 성질

## 대표적인 영향함수

| 범함수 | 영향함수 |
| --- | --- |
| 평균 | $x-\mu$ |
| 분산 | $(x-\mu)^2-\sigma^2$ |
| 중앙값 | $\mathrm{sign}(x-m)/(2f(m))$ |
| $p$ 분위수 $q$ | $(p-\mathbf 1\lbrack x\le q\rbrack)/f(q)$ |
| [M-추정량](m-estimators.md) | $\psi(x,\theta)/\bigl(-\mathbb E\thinspace\partial_\theta\psi(X,\theta)\bigr)$ |

중앙값은 $F(m)=1/2$ 의 양변을 섞은 분포에서 미분해 얻는다. 섞은 분포의 중앙값 $m_\varepsilon$ 은 $(1-\varepsilon)F(m_\varepsilon)+\varepsilon\mathbf 1\lbrack x\le m_\varepsilon\rbrack=1/2$ 을 만족하고, $\varepsilon$ 으로 미분하면 위 표의 값이 나온다. [분위수](quantiles.md)도 같은 계산이다.

## 평균 0

$T$ 가 섞는 분포에 대해 미분가능하면 $\mathbb E_F\lbrack\mathrm{IF}(X;T,F)\rbrack=0$ 이다. 분포 $G$ 를 섞을 때의 변화율은 $\int\mathrm{IF}(x;T,F)\thinspace dG(x)$ 이고, $G=F$ 이면 $(1-\varepsilon)F+\varepsilon F=F$ 여서 $T$ 가 변하지 않는다.

## von Mises 전개와 점근 분산

$T$ 가 충분히 매끄러우면 다음 전개가 성립한다[^2].

$$
T(F_n)=T(F)+\frac1n\sum\mathrm{IF}(X_i;T,F)+o_p(n^{-1/2})
$$

합은 $i=1$ 부터 $n$ 까지 걸친다. 오른쪽 합을 $n$ 으로 나눈 것은 평균 $0$ 인 독립 항의 평균이므로 [중심극한정리](central-limit-theorem.md)에서 다음 분포수렴이 나온다.

$$
\sqrt n\bigl(T(F_n)-T(F)\bigr)\xrightarrow{d}N\bigl(0,\thinspace\mathbb E_F\lbrack\mathrm{IF}(X)^2\rbrack\bigr)
$$

평균이면 점근 분산이 $\sigma^2$ 이고, 중앙값이면 $1/(4f(m)^2)$ 이다. 이 전개가 성립하는 조건은 $T$ 의 Hadamard 미분가능성(Hadamard differentiability)이고, 이때 이 결과를 함수 델타 방법(functional delta method)이라 한다. [델타 방법](delta-method.md)의 $g'(\theta)$ 대신 영향함수가 들어간 꼴이다.

## Hampel 의 최적성

F. R. Hampel 은 총오차 민감도를 $\gamma^\ast\le c$ 로 묶은 위치 추정량 가운데 정규분포에서 점근 분산이 가장 작은 것을 구했다[^1]. 답은 영향함수가 $x-\mu$ 를 구간 $\lbrack -k,k\rbrack$ 로 자른 값에 비례하는 Huber 추정량이다.

# 활용

- 분산 추정. 영향함수의 표본 버전 $\mathrm{IF}(X_i;T,F_n)$ 의 제곱 평균을 $n$ 으로 나누면 무한소 jackknife(infinitesimal jackknife) 분산 추정량이다. [Jackknife](jackknife.md)의 $(n-1)(\hat\theta-\hat\theta_{(i)})$ 는 그 차분 근사다.
- 강건 통계. 영향함수가 유계인 추정량은 관측값 하나가 추정값을 끝없이 끌고 가지 못한다. [붕괴점](breakdown-point.md)이 섞을 수 있는 오염의 비율을 재는 것과 짝을 이룬다.
- 회귀 진단. 회귀계수의 영향함수를 표본에서 계산한 값이 관측값마다의 영향도이고, 그 크기로 영향력이 큰 관측값을 찾는다.
- 기계학습의 학습 자료 귀속. 학습한 모형의 매개변수에 대한 영향함수로, 학습 자료 한 점을 뺐을 때 예측이 어떻게 바뀌는지를 다시 학습하지 않고 근사한다[^3].

[^1]: F. R. Hampel, "The influence curve and its role in robust estimation", *Journal of the American Statistical Association* 69 (1974), 383–393.

[^2]: A. W. van der Vaart, *Asymptotic Statistics*, Cambridge University Press (1998), 20장.

[^3]: P. W. Koh, P. Liang, "Understanding black-box predictions via influence functions", *Proceedings of the 34th International Conference on Machine Learning* (2017), 1885–1894.

# 연관 문서

## 선수지식

- [델타 방법](delta-method.md)

## 더 알아보기

- [절사평균](trimmed-mean.md)

#statistics #probability #machine_learning
