# Hanson–Wright 부등식

# 개요

**Hanson–Wright 부등식(Hanson–Wright inequality)** 은 독립인 확률변수 $X_1,\dots,X_n$ 으로 만든 이차식 $\sum_{i,j}a\_{ij}X_iX_j$ 가 평균에서 벗어날 확률의 상한이다. 표준정규분포를 따르는 값 $100$ 개의 제곱합은 평균이 $100$ 이고, $152$ 를 넘을 확률은 1% 이하다. 계수 $a\_{ij}$ 가 섞인 이차식에서는 이런 한계를 어떤 수로 적어야 하는지가 물음이다.

이 부등식은 그 한계를 계수 행렬의 Frobenius 노름과 작용소 노름 두 개로 적고, 작은 편차에서는 정규분포처럼, 큰 편차에서는 지수분포처럼 줄어드는 꼬리를 준다.

# 직관

$g=(g_1,\dots,g_n)$ 이 독립 표준정규이면 $\Vert g\Vert^2$ 는 자유도 $n$ 인 [카이제곱 분포](chi-squared-distribution.md)를 따르고 평균이 $n$ 이다. Laurent 와 Massart 는 모든 $x\gt 0$ 에서 다음을 보였다[^1].

$$
\mathbb P\bigl(\Vert g\Vert^2-n\ge 2\sqrt{nx}+2x\bigr)\le e^{-x}
$$

$n=100$, $x=4.6$ 이면 $e^{-x}\approx 0.01$ 이고 $2\sqrt{nx}+2x\approx 52$ 다. 이 상한은 느슨해서, 자유도 $100$ 인 카이제곱 분포의 99% 분위수는 약 $136$ 이다.

편차를 $t=2\sqrt{nx}+2x$ 로 두고 $x$ 를 $t$ 로 되돌려 보면 두 영역이 보인다. $x$ 가 $n$ 보다 작을 때는 $2\sqrt{nx}$ 항이 크므로 $t\approx 2\sqrt{nx}$, 곧 $x\approx t^2/(4n)$ 이어서 꼬리가 $e^{-t^2/(4n)}$ 꼴이다. $x$ 가 $n$ 보다 클 때는 $2x$ 항이 크므로 $x\approx t/2$ 이어서 꼬리가 $e^{-t/2}$ 꼴이다. 앞 꼬리는 많은 항이 조금씩 더해진 결과이고, 뒤 꼬리는 $g_i^2$ 하나가 큰 값을 내는 경우다.

정규분포 벡터는 회전해도 분포가 같다. 대칭행렬 $A$ 를 직교행렬 $Q$ 와 고윳값 $\lambda_i$ 로 $A=Q\Lambda Q^{\mathsf T}$ 라 쓰면, $h=Q^{\mathsf T}g$ 도 독립 표준정규이므로 다음이 성립한다.

$$
\begin{aligned}
g^{\mathsf T}Ag&=h^{\mathsf T}\Lambda h\cr
&=\sum_i\lambda_ih_i^2
\end{aligned}
$$

평균 $\sum_i\lambda_i$ 를 빼면 독립인 $\lambda_i(h_i^2-1)$ 의 합이다. $h_i^2-1$ 의 분산이 $2$ 이므로 합의 분산은 $2\sum_i\lambda_i^2$ 이고, 한 항이 낼 수 있는 크기는 $\lvert\lambda_i\rvert$ 에 비례한다. 그래서 [Bernstein 부등식](bernstein-inequality.md)의 두 영역이 그대로 나타나고, 분산 쪽 크기는 $\sum_i\lambda_i^2=\Vert A\Vert\_F^2$, 한 항의 크기는 $\max_i\vert\lambda_i\vert=\Vert A\Vert$ 가 된다. Hanson–Wright 부등식은 정규분포가 아닌 독립 좌표에서도 같은 두 노름으로 같은 꼴의 꼬리를 준다.

# 정의

$n\times n$ 실수 행렬 $A=(a\_{ij})$ 의 **Frobenius 노름(Frobenius norm)** 은 $\Vert A\Vert\_F=(\sum_{i,j}a\_{ij}^2)^{1/2}$ 이고, 작용소 노름은 $\Vert A\Vert=\max_{\Vert x\Vert=1}\Vert Ax\Vert$ 이다. 대칭행렬에서는 각각 고윳값의 제곱합의 제곱근과 고윳값 절댓값의 최댓값이다. 앞의 것은 $\Vert A\Vert\_F^2=\mathrm{tr}(A^{\mathsf T}A)$ 가 직교 대각화로 바뀌지 않아서 나온다. 성분이 모두 $1$ 인 $2\times 2$ 행렬은 고윳값이 $2$ 와 $0$ 이어서 두 노름이 모두 $2$ 다. 단위행렬 $I_n$ 은 $\Vert I_n\Vert\_F=\sqrt n$, $\Vert I_n\Vert=1$ 이어서 두 노름이 크게 벌어진다.

확률변수 $X$ 가 평균이 $0$ 이고 [집중부등식](concentration-inequalities.md)의 뜻에서 매개변수 $K$ 의 sub-Gaussian 이면, 곧 모든 $\lambda$ 에서 $\mathbb E e^{\lambda X}\le e^{\lambda^2K^2/2}$ 이면 이 문서에서는 $X$ 를 $K$ sub-Gaussian 이라 한다. 표준정규분포는 적률생성함수가 정확히 $e^{\lambda^2/2}$ 여서 $1$ sub-Gaussian 이다. $\pm 1$ 을 같은 확률로 갖는 변수도 $1$ sub-Gaussian 이다. 그 적률생성함수 $\cosh\lambda$ 를 급수로 펼치면 $\sum_k\lambda^{2k}/(2k)!$ 이고, $(2k)!\ge 2^kk!$ 여서 각 항이 $e^{\lambda^2/2}$ 의 급수 항 $\lambda^{2k}/(2^kk!)$ 이하다.

# 성질

## Hanson–Wright 부등식

정리(Hanson–Wright, Rudelson–Vershynin)[^2][^3]. 절대상수 $c\gt 0$ 이 있어 다음이 성립한다. $X=(X_1,\dots,X_n)$ 의 좌표가 독립이고 각각 $K$ sub-Gaussian 이면, 모든 $n\times n$ 실수 행렬 $A$ 와 $t\ge 0$ 에서 다음이 성립한다.

$$
\begin{aligned}
&\mathbb P\bigl(\vert X^{\mathsf T}AX-\mathbb E X^{\mathsf T}AX\vert\gt t\bigr)\cr
&\qquad\le 2\exp\Bigl(-c\min\Bigl(\frac{t^2}{K^4\Vert A\Vert\_F^2},\frac{t}{K^2\Vert A\Vert}\Bigr)\Bigr)
\end{aligned}
$$

최솟값 안의 앞 항이 작은 $t$ 에서 정규분포 꼴의 꼬리를, 뒤 항이 큰 $t$ 에서 지수분포 꼴의 꼬리를 준다. 두 항이 같아지는 경계는 $t=K^2\Vert A\Vert\_F^2/\Vert A\Vert$ 다.

$A=I$ 이고 $X=g$ 이면 $\Vert I\Vert\_F^2=n$, $\Vert I\Vert=1$ 이므로 지수가 $-c\min(t^2/n,\thinspace t)$ 가 된다. 직관 절의 카이제곱 꼬리 $e^{-t^2/(4n)}$ 과 $e^{-t/2}$ 와 상수배 안에서 같고, 경계도 $t\approx n$ 으로 같다.

## 증명의 요지

$X^{\mathsf T}AX$ 를 대각 부분 $\sum_ia\_{ii}X_i^2$ 와 비대각 부분 $\sum_{i\ne j}a\_{ij}X_iX_j$ 로 나눈다. $i\ne j$ 이면 독립성과 평균 $0$ 에서 $\mathbb E X_iX_j=0$ 이므로 비대각 부분의 평균은 $0$ 이다. 그래서 $\mathbb E X^{\mathsf T}AX=\sum_ia\_{ii}\mathbb E X_i^2$ 이고, 두 부분의 편차를 따로 누른 뒤 합치면 된다.

대각 부분은 독립인 $a\_{ii}(X_i^2-\mathbb E X_i^2)$ 의 합이다. sub-Gaussian 변수의 제곱은 꼬리가 지수적으로 줄어드는 변수이므로 Bernstein 꼴의 부등식으로 $\sum a\_{ii}^2\le\Vert A\Vert\_F^2$ 와 $\max\vert a\_{ii}\vert\le\Vert A\Vert$ 의 꼬리가 나온다.

비대각 부분에는 분리 부등식(decoupling inequality)을 쓴다. $X'$ 이 $X$ 와 독립이고 분포가 같으면 볼록함수 $F$ 에 대해 다음이 성립한다.

$$
\mathbb E F\Bigl(\sum_{i\ne j}a\_{ij}X_iX_j\Bigr)\le\mathbb E F\Bigl(4\sum_{i,j}a\_{ij}X_iX_j'\Bigr)
$$

$X'$ 을 고정하고 $v=AX'$ 이라 두면 $\sum_{i,j}a\_{ij}X_iX_j'=\langle X,v\rangle=\sum_iv_iX_i$ 다. 좌표가 독립이므로 적률생성함수가 곱으로 갈라진다.

$$
\begin{aligned}
\mathbb E e^{\lambda\langle X,v\rangle}&=\prod_i\mathbb E e^{\lambda v_iX_i}\le\prod_ie^{\lambda^2v_i^2K^2/2}\cr
&=e^{\lambda^2K^2\Vert v\Vert^2/2}
\end{aligned}
$$

곧 $X$ 에 대해 매개변수가 $K\Vert AX'\Vert$ 인 sub-Gaussian 이다. 이제 $X'$ 에 대한 기댓값을 취하면 남는 것은 $\mathbb E\exp(\lambda^2K^2\Vert AX'\Vert^2/2)$ 의 상한이다. $X'$ 을 표준정규 벡터 $g$ 로 바꾸어도 이 기댓값이 상수배 안에서 커지지 않음을 보이면, 정규분포 계산만 남는다.

$A$ 의 특이값을 $s_i$ 라 하면 직관 절의 회전 논법으로 $\Vert Ag\Vert^2$ 는 $\sum_is_i^2g_i^2$ 와 분포가 같고, $\mathbb E e^{\mu g_i^2}=(1-2\mu)^{-1/2}$ 이다. $0\le x\le\tfrac12$ 에서 $-\tfrac12\log(1-x)\le x$ 이므로 다음이 나온다.

$$
\begin{aligned}
\mathbb E e^{\mu\Vert Ag\Vert^2}&=\prod_i(1-2\mu s_i^2)^{-1/2}\cr
&\le e^{2\mu\sum_is_i^2}=e^{2\mu\Vert A\Vert\_F^2}
\end{aligned}
$$

이 부등식은 모든 $i$ 에서 $2\mu s_i^2\le\tfrac12$ 일 때, 곧 $\mu\le 1/(4\Vert A\Vert^2)$ 일 때 쓸 수 있다. $\mu=\lambda^2K^2/2$ 를 넣으면 $\vert\lambda\vert\le c/(K^2\Vert A\Vert)$ 에서 상한이 $\exp(C\lambda^2K^4\Vert A\Vert\_F^2)$ 꼴로 나온다. $\lambda$ 의 범위 제한이 작용소 노름 쪽 꼬리를, 지수의 $\Vert A\Vert\_F^2$ 가 Frobenius 노름 쪽 꼬리를 만든다.

## 무작위 벡터의 노름

정리(Rudelson–Vershynin)[^3]. 같은 가정에서 각 좌표의 분산이 $1$ 이면, $m\times n$ 행렬 $B$ 에 대해 다음이 성립한다.

$$
\mathbb P\bigl(\bigl\vert\Vert BX\Vert-\Vert B\Vert\_F\bigr\vert\gt t\bigr)\le 2\exp\Bigl(-\frac{ct^2}{K^4\Vert B\Vert^2}\Bigr)
$$

$\Vert BX\Vert^2=X^{\mathsf T}B^{\mathsf T}BX$ 의 평균은 분산이 $1$ 이어서 $\sum_{i}(B^{\mathsf T}B)\_{ii}=\Vert B\Vert\_F^2$ 이다. $\Vert B^{\mathsf T}B\Vert\_F\le\Vert B\Vert\Vert B\Vert\_F$ 와 $\Vert B^{\mathsf T}B\Vert=\Vert B\Vert^2$ 를 Hanson–Wright 부등식에 넣으면 된다.

제곱에서 노름으로 옮기면 두 꼬리가 하나로 합쳐진다. $a=\Vert BX\Vert$, $b=\Vert B\Vert\_F$ 라 하면 $a^2-b^2=(a-b)(a+b)$ 이고 $a+b\ge\max(b,\lvert a-b\rvert)$ 이므로, $\lvert a-b\rvert\gt t$ 이면 다음이 성립한다.

$$
\begin{aligned}
\lvert a^2-b^2\rvert&\gt u,\cr
u&=\max(tb,\thinspace t^2)
\end{aligned}
$$

$K=1$ 로 두고 이 $u$ 를 Hanson–Wright 부등식의 최솟값에 넣는다. $u\ge tb$ 에서 앞 항이 $u^2/(\Vert B\Vert^2b^2)\ge t^2/\Vert B\Vert^2$ 이고, $u\ge t^2$ 에서 뒤 항이 $u/\Vert B\Vert^2\ge t^2/\Vert B\Vert^2$ 이다. 두 항이 모두 $t^2/\Vert B\Vert^2$ 이상이어서 정규분포 꼴의 꼬리 하나만 남는다.

# 활용

- 차원 축소. 성분이 독립 sub-Gaussian 인 무작위 행렬로 벡터를 사영하면 길이가 거의 보존된다는 [Johnson–Lindenstrauss 보조정리](johnson-lindenstrauss-lemma.md)는 무작위 벡터의 노름 정리에서 나온다.
- 부분공간까지의 거리. 좌표가 독립인 무작위 벡터에서 고정된 $d$ 차원 부분공간까지의 거리는 $\sqrt{n-d}$ 근처에 모인다. 직교여공간으로의 사영 $P$ 는 $\Vert P\Vert\_F=\sqrt{n-d}$, $\Vert P\Vert=1$ 이므로 무작위 벡터의 노름 정리에서 이것이 나온다. 이 사실은 무작위 행렬의 가장 작은 특이값을 아래에서 누를 때 쓴다[^3].
- 공분산 추정과 이차형 통계량. 표본 이차형식, 무작위 그래프의 인접행렬로 만든 이차식, 신호처리의 에너지 검출 통계량이 평균에서 벗어날 확률을 계수 행렬의 두 노름으로 계산한다.

[^1]: B. Laurent, P. Massart, "Adaptive estimation of a quadratic functional by model selection", Annals of Statistics 28 (2000), 1302–1338.
[^2]: D. L. Hanson, F. T. Wright, "A bound on tail probabilities for quadratic forms in independent random variables", Annals of Mathematical Statistics 42 (1971), 1079–1083.
[^3]: M. Rudelson, R. Vershynin, "Hanson–Wright inequality and sub-gaussian concentration", Electronic Communications in Probability 18 (2013), no. 82, 1–9.

# 연관 문서

## 선수지식

- [Bernstein 부등식](bernstein-inequality.md)
- [카이제곱 분포](chi-squared-distribution.md)

## 더 알아보기

아직 연결한 문서가 없다.

#probability #statistics #linear_algebra
