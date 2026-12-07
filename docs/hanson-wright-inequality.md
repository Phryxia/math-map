# Hanson–Wright 부등식

# 개요

**Hanson–Wright 부등식(Hanson–Wright inequality)** 은 독립인 확률변수 $X_1,\dots,X_n$ 으로 만든 이차식 $\sum_{i,j}a\_{ij}X_iX_j$ 가 평균에서 벗어날 확률의 상한이다. 표준정규분포를 따르는 값 $100$ 개의 제곱합은 평균이 $100$ 이고, $152$ 를 넘을 확률은 1% 이하다. 계수 $a\_{ij}$ 가 섞인 이차식에서는 이런 한계를 어떤 수로 적어야 하는지가 물음이다.

이 부등식은 그 한계를 계수 행렬의 Frobenius 노름과 작용소 노름 두 개로 적고, 작은 편차에서는 정규분포처럼, 큰 편차에서는 지수분포처럼 줄어드는 꼬리를 준다.

# 직관

$g=(g_1,\dots,g_n)$ 이 독립 표준정규이면 $\Vert g\Vert^2$ 는 자유도 $n$ 인 [카이제곱 분포](chi-squared-distribution.md)를 따르고 평균이 $n$ 이다. Laurent 와 Massart 는 모든 $x\gt 0$ 에서 다음을 보였다[^1].

$$
\mathbb P\bigl(\Vert g\Vert^2-n\ge 2\sqrt{nx}+2x\bigr)\le e^{-x}
$$

$n=100$, $x=4.6$ 이면 $e^{-x}\approx 0.01$ 이고 $2\sqrt{nx}+2x\approx 52$ 다. $x$ 가 작을 때는 $2\sqrt{nx}$ 항이 크고 꼬리가 $e^{-t^2/(4n)}$ 꼴이며, $x$ 가 클 때는 $2x$ 항이 크고 꼬리가 $e^{-t/2}$ 꼴이다. 앞 꼬리는 많은 항이 조금씩 더해진 결과이고, 뒤 꼬리는 $g_i^2$ 하나가 큰 값을 내는 경우다.

정규분포 벡터는 회전해도 분포가 같으므로, 대칭행렬 $A$ 로 만든 $g^{\mathsf T}Ag$ 는 $A$ 의 고윳값 $\lambda_i$ 로 대각화하면 $\sum_i\lambda_ig_i^2$ 와 분포가 같다. 이것은 독립인 $\lambda_i(g_i^2-1)$ 의 합이므로 [Bernstein 부등식](bernstein-inequality.md)의 두 영역이 그대로 나타나고, 분산 쪽 크기는 $\sum_i\lambda_i^2=\Vert A\Vert\_F^2$, 한 항의 크기는 $\max_i\vert\lambda_i\vert=\Vert A\Vert$ 가 된다. Hanson–Wright 부등식은 정규분포가 아닌 독립 좌표에서도 같은 두 노름으로 같은 꼴의 꼬리를 준다.

# 정의

$n\times n$ 실수 행렬 $A=(a\_{ij})$ 의 **Frobenius 노름(Frobenius norm)** 은 $\Vert A\Vert\_F=(\sum_{i,j}a\_{ij}^2)^{1/2}$ 이고, 작용소 노름은 $\Vert A\Vert=\max_{\Vert x\Vert=1}\Vert Ax\Vert$ 이다. 대칭행렬에서는 각각 고윳값의 제곱합의 제곱근과 고윳값 절댓값의 최댓값이다.

확률변수 $X$ 가 평균이 $0$ 이고 [집중부등식](concentration-inequalities.md)의 뜻에서 매개변수 $K$ 의 sub-Gaussian 이면, 곧 모든 $\lambda$ 에서 $\mathbb E e^{\lambda X}\le e^{\lambda^2K^2/2}$ 이면 이 문서에서는 $X$ 를 $K$ sub-Gaussian 이라 한다. 표준정규분포는 $1$ sub-Gaussian 이고, $\pm 1$ 을 같은 확률로 갖는 변수도 $1$ sub-Gaussian 이다.

# 성질

## Hanson–Wright 부등식

정리(Hanson–Wright, Rudelson–Vershynin)[^2][^3]. 절대상수 $c\gt 0$ 이 있어 다음이 성립한다. $X=(X_1,\dots,X_n)$ 의 좌표가 독립이고 각각 $K$ sub-Gaussian 이면, 모든 $n\times n$ 실수 행렬 $A$ 와 $t\ge 0$ 에서 다음이 성립한다.

$$
\mathbb P\bigl(\vert X^{\mathsf T}AX-\mathbb E X^{\mathsf T}AX\vert\gt t\bigr)\le 2\exp\Bigl(-c\min\Bigl(\frac{t^2}{K^4\Vert A\Vert\_F^2},\frac{t}{K^2\Vert A\Vert}\Bigr)\Bigr)
$$

$A=I$ 이고 $X=g$ 이면 직관 절의 카이제곱 꼬리와 상수배 안에서 같다. $\Vert I\Vert\_F^2=n$, $\Vert I\Vert=1$ 이다.

## 증명의 요지

$X^{\mathsf T}AX$ 를 대각 부분 $\sum_ia\_{ii}X_i^2$ 와 비대각 부분 $\sum_{i\ne j}a\_{ij}X_iX_j$ 로 나눈다.

대각 부분은 독립인 $a\_{ii}(X_i^2-\mathbb E X_i^2)$ 의 합이다. sub-Gaussian 변수의 제곱은 꼬리가 지수적으로 줄어드는 변수이므로 Bernstein 꼴의 부등식으로 $\sum a\_{ii}^2\le\Vert A\Vert\_F^2$ 와 $\max\vert a\_{ii}\vert\le\Vert A\Vert$ 의 꼬리가 나온다.

비대각 부분에는 분리 부등식(decoupling inequality)을 쓴다. $X'$ 이 $X$ 와 독립이고 분포가 같으면 볼록함수 $F$ 에 대해 다음이 성립한다.

$$
\mathbb E F\Bigl(\sum_{i\ne j}a\_{ij}X_iX_j\Bigr)\le\mathbb E F\Bigl(4\sum_{i,j}a\_{ij}X_iX_j'\Bigr)
$$

$X'$ 을 고정하면 $\sum_{i,j}a\_{ij}X_iX_j'=\langle X,AX'\rangle$ 은 $X$ 의 일차식이므로 매개변수가 $K\Vert AX'\Vert$ 인 sub-Gaussian 이다. 남은 것은 $\mathbb E\exp(\lambda^2K^2\Vert AX'\Vert^2)$ 의 상한이다. $X$, $X'$ 을 표준정규 벡터로 바꾸어도 이 기댓값이 상수배 안에서 커지지 않음을 보이면, 직관 절의 정규분포 계산으로 $\vert\lambda\vert\le c/(K^2\Vert A\Vert)$ 에서 상한이 $\exp(C\lambda^2K^4\Vert A\Vert\_F^2)$ 로 나온다.

## 무작위 벡터의 노름

정리(Rudelson–Vershynin)[^3]. 같은 가정에서 각 좌표의 분산이 $1$ 이면, $m\times n$ 행렬 $B$ 에 대해 다음이 성립한다.

$$
\mathbb P\bigl(\bigl\vert\Vert BX\Vert-\Vert B\Vert\_F\bigr\vert\gt t\bigr)\le 2\exp\Bigl(-\frac{ct^2}{K^4\Vert B\Vert^2}\Bigr)
$$

$\Vert BX\Vert^2=X^{\mathsf T}B^{\mathsf T}BX$ 의 평균이 $\Vert B\Vert\_F^2$ 이고, $\Vert B^{\mathsf T}B\Vert\_F\le\Vert B\Vert\Vert B\Vert\_F$, $\Vert B^{\mathsf T}B\Vert=\Vert B\Vert^2$ 를 Hanson–Wright 부등식에 넣으면 된다. 제곱에서 노름으로 옮기면 두 꼬리가 하나로 합쳐진다.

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
