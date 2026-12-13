# Gordon 부등식

# 개요

**Gordon 부등식(Gordon's inequality)** 은 정규분포를 따르는 값들을 표처럼 늘어놓고 행마다 최댓값을 취한 뒤 그 최솟값을 취한 양을, 공분산이 단순한 다른 표의 같은 양과 비교하는 정리다. 성분이 독립 표준정규인 $m\times n$ 행렬 $G$ 가 단위벡터 $u$ 를 얼마나 짧게 보낼 수 있는지, 곧 가장 작은 특이값을 알고 싶을 때 이 양이 나온다. $\Vert Gu\Vert$ 는 $v$ 에 대한 최댓값이고 그것을 $u$ 에 대해 최소로 하므로, 최댓값만 다루는 [Slepian 보조정리](slepian-lemma.md)로는 비교할 수 없다. 이 부등식은 최소최대 꼴을 두 독립 정규 벡터의 길이의 차와 비교해 가장 작은 특이값의 평균이 $\sqrt m-\sqrt n$ 이상임을 보인다.

# 직관

$m\ge n$ 이고 $G$ 가 성분이 독립 표준정규인 $m\times n$ 행렬이다. 단위벡터 $u\in\mathbb R^n$ 하나를 고정하면 $Gu$ 는 성분이 독립 표준정규인 길이 $m$ 의 벡터이므로 $\Vert Gu\Vert$ 는 대략 $\sqrt m$ 이다. 그러나 $u$ 를 모든 방향에서 골라 가장 짧은 것을 찾으면 $\sqrt m$ 보다 작아진다. 얼마나 작아지는지가 물음이다.

$\Vert Gu\Vert$ 는 단위벡터 $v\in\mathbb R^m$ 에 대한 $\langle Gu,v\rangle$ 의 최댓값이다. 그래서 가장 작은 특이값은 다음의 최소최대 꼴이다.

$$
s_{\min}(G)=\min_{\Vert u\Vert=1}\thinspace\max_{\Vert v\Vert=1}\langle Gu,v\rangle
$$

$\langle Gu,v\rangle$ 대신 독립인 표준정규 벡터 $g\in\mathbb R^n$, $h\in\mathbb R^m$ 으로 만든 식을 넣으면 계산이 바로 된다. 이 식은 $u$ 와 $v$ 가 따로 놀아서 최대와 최소를 하나씩 풀 수 있다.

$$
\begin{aligned}
\max_{\Vert v\Vert=1}\bigl(\langle g,u\rangle+\langle h,v\rangle\bigr)&=\langle g,u\rangle+\Vert h\Vert\cr
\min_{\Vert u\Vert=1}\bigl(\langle g,u\rangle+\Vert h\Vert\bigr)&=\Vert h\Vert-\Vert g\Vert
\end{aligned}
$$

첫 줄은 $v$ 를 $h$ 의 방향으로, 둘째 줄은 $u$ 를 $g$ 의 반대 방향으로 고른 것이다. 길이 $k$ 인 표준정규 벡터의 길이는 대략 $\sqrt k$ 이므로 평균은 대략 $\sqrt m-\sqrt n$ 이다. 예를 들어 $m=400$, $n=100$ 이면 고정한 $u$ 의 $\Vert Gu\Vert$ 는 $20$ 정도인데, 가장 짧은 방향에서는 $20-10=10$ 정도까지 줄어든다.

두 식은 $u$ 가 같으면 $v$ 를 바꿀 때의 흔들림이 같고, $u$ 가 다르면 바꾼 식이 더 크게 흔들린다. 최솟값을 취하는 쪽에서 더 크게 흔들리는 식이 더 작은 최솟값을 가지므로, 원래 식의 최소최대가 바꾼 식의 것보다 크다. 그러면 $s_{\min}(G)$ 의 평균이 $\sqrt m-\sqrt n$ 정도 이상이다.

# 정의

## Gordon 부등식

$U$ 와 $V$ 가 유한집합이고 $(X_{uv})$, $(Y_{uv})$, $u\in U$, $v\in V$ 가 평균이 $0$ 인 정규분포 벡터다. 다음을 가정한다.

- 모든 $u,v$ 에서 $\mathbb E X_{uv}^2=\mathbb E Y_{uv}^2$.
- 같은 행. 모든 $u$ 와 $v,v'$ 에서 $\mathbb E(X_{uv}-X_{uv'})^2\ge\mathbb E(Y_{uv}-Y_{uv'})^2$.
- 다른 행. $u\ne u'$ 인 모든 $u,u'$ 와 모든 $v,v'$ 에서 $\mathbb E(X_{uv}-X_{u'v'})^2\le\mathbb E(Y_{uv}-Y_{u'v'})^2$.

그러면 모든 실수 $\tau$ 에서 다음이 성립한다[^1].

$$
\mathbb P\Bigl(\min_{u}\max_{v}X_{uv}\ge\tau\Bigr)\ge\mathbb P\Bigl(\min_{u}\max_{v}Y_{uv}\ge\tau\Bigr)
$$

특히 $\mathbb E\min_u\max_vX_{uv}\ge\mathbb E\min_u\max_vY_{uv}$ 다. $U$ 가 한 점이면 최소가 없어지고, 같은 행의 조건만 남아 Slepian 보조정리가 된다.

직관 절에서 $U$ 와 $V$ 는 단위구면이다. 유한집합에서 얻은 부등식을 단위구면의 유한 부분집합들에 쓰고 극한을 취하면 구면에서도 성립한다.

## Gauss 폭

집합 $S\subset\mathbb R^n$ 의 **Gauss 폭(Gaussian width)** 은 다음이다. $g$ 는 표준정규 벡터다.

$$
w(S)=\mathbb E\sup_{x\in S}\langle g,x\rangle
$$

$g$ 를 무작위 방향으로 보고 그 방향으로 $S$ 가 얼마나 멀리 뻗어 있는지를 평균한 값이다. $S$ 가 $\mathbb R^n$ 의 단위구면이면 $x$ 를 $g$ 의 방향으로 골라 $w(S)=\mathbb E\Vert g\Vert$ 다. 이 값을 $a_n$ 으로 쓰고, 다음 범위에 있다.

$$
\frac{n}{\sqrt{n+1}}\le a_n\le\sqrt n
$$

예를 들어 $a_1=\sqrt{2/\pi}\approx 0.80$ 이고, $n$ 이 크면 $a_n$ 과 $\sqrt n$ 의 차가 $0$ 으로 간다. $S$ 가 $k$ 차원 부분공간과 단위구면의 교집합이면 $g$ 를 그 부분공간에 사영한 길이만 남아 $w(S)=a_k$ 다.

# 성질

## 증명의 요지

[Slepian 보조정리](slepian-lemma.md)의 증명처럼 $X$ 와 $Y$ 를 독립으로 두고 $0\le s\le 1$ 에서 다음처럼 잇는다.

$$
Z(s)=\sqrt s\thinspace X+\sqrt{1-s}\thinspace Y
$$

최소최대가 $\lambda$ 를 넘는 것은 모든 행에서 어떤 성분이 $\lambda$ 를 넘는 것과 같다. 한 행에서 어떤 성분이 넘는 사건은 그 행의 모든 성분이 $\lambda$ 이하인 사건의 여사건이므로, 확률은 지시함수로 다음과 같이 적힌다.

$$
\mathbb P\Bigl(\bigcap_u\bigcup_v\lbrace Z_{uv}\gt\lambda\rbrace\Bigr)=\mathbb E\prod_u\Bigl(1-\prod_v\mathbf 1\lbrace Z_{uv}\le\lambda\rbrace\Bigr)
$$

지시함수를 매끄러운 함수로 바꾸고 $s$ 로 미분하면, 같은 행의 두 성분에 대한 이계 편도함수는 $0$ 이하이고 다른 행의 두 성분에 대한 것은 $0$ 이상이다. 공분산 조건의 부호도 같은 행과 다른 행에서 반대이므로 도함수의 모든 항이 $0$ 이상이다. 그래서 $s=1$ 의 확률이 $s=0$ 의 것 이상이다.

## 가장 작은 특이값

정리(Gordon)[^1]. $m\ge n$ 이고 $G$ 가 성분이 독립 표준정규인 $m\times n$ 행렬이면 다음이 성립한다.

$$
\mathbb E\thinspace s_{\min}(G)\ge a_m-a_n\ge\sqrt m-\sqrt n
$$

예를 들어 $m=400$, $n=100$ 이면 가장 작은 특이값의 평균이 $10$ 정도 이상이다.

증명. 분산을 맞추려고 독립인 표준정규 $\gamma$ 를 더해 두 표를 다음처럼 둔다.

$$
\begin{aligned}
X_{uv}&=\langle Gu,v\rangle+\gamma\cr
Y_{uv}&=\langle g,u\rangle+\langle h,v\rangle
\end{aligned}
$$

$\langle Gu,v\rangle$ 의 분산은 $\Vert u\Vert^2\Vert v\Vert^2=1$ 이라, $\gamma$ 를 더하면 둘의 분산이 모두 $2$ 다. $a=\langle u,u^\prime\rangle$, $b=\langle v,v^\prime\rangle$ 로 쓰고 증분을 하나씩 계산한다. $Y$ 의 증분은 $g$ 와 $h$ 가 독립이라 두 길이의 제곱의 합이다. $X$ 의 증분에서는 $\gamma$ 가 지워지고, 행렬 $uv^\top-u^\prime v^{\prime\top}$ 의 성분 제곱합이 남는다.

$$
\begin{aligned}
\mathbb E(Y_{uv}-Y_{u^\prime v^\prime})^2&=\Vert u-u^\prime\Vert^2+\Vert v-v^\prime\Vert^2\cr
&=(2-2a)+(2-2b)\cr
\mathbb E(X_{uv}-X_{u^\prime v^\prime})^2&=1+1-2ab
\end{aligned}
$$

둘을 빼면 인수분해된다.

$$
\begin{aligned}
(4-2a-2b)-(2-2ab)
&=2-2a-2b+2ab\cr
&=2(1-a)(1-b)
\end{aligned}
$$

$a,b\le 1$ 이므로 이 값은 $0$ 이상이고, $u=u^\prime$ 이면 $a=1$ 이라 $0$ 이다. 그래서 같은 행에서는 증분이 같고 다른 행에서는 $Y$ 의 증분이 크므로 Gordon 부등식의 가정이 성립한다. $X$ 의 최소최대는 $s_{\min}(G)+\gamma$ 이고 $\gamma$ 의 평균이 $0$ 이므로 다음이 나온다.

$$
\begin{aligned}
\mathbb E\thinspace s_{\min}(G)
&\ge\mathbb E\Vert h\Vert-\mathbb E\Vert g\Vert\cr
&=a_m-a_n
\end{aligned}
$$

마지막 부등식은 $a_k-\sqrt k$ 가 $k$ 에 대해 증가한다는 것에서 나온다[^2]. 증가하므로 $m\ge n$ 이면 $a_m-\sqrt m\ge a_n-\sqrt n$ 이고, 옮기면 $a_m-a_n\ge\sqrt m-\sqrt n$ 이다.

같은 비교를 Slepian 보조정리에 쓰면 가장 큰 특이값의 평균이 $\sqrt m+\sqrt n$ 이하라는 위쪽 한계가 나온다.

## 그물 통과 정리

정리(Gordon)[^3]. $S$ 가 $\mathbb R^n$ 의 단위구면의 닫힌 부분집합이고 $G$ 가 성분이 독립 표준정규인 $m\times n$ 행렬이다. $w(S)\lt a_m$ 이면 $G$ 의 영공간이 $S$ 와 만나지 않을 확률은 다음 이상이다.

$$
1-\exp\Bigl(-\frac12\bigl(a_m-w(S)\bigr)^2\Bigr)
$$

이 정리를 **그물 통과 정리(escape through a mesh theorem)** 라 한다.

증명의 요지. 영공간이 $S$ 를 피하는 것은 $\min_{x\in S}\Vert Gx\Vert\gt 0$ 과 같다. 가장 작은 특이값의 증명에서 $u$ 의 범위를 $S$ 로 바꾸면 이 최솟값의 평균이 $a_m-w(S)$ 이상이다. 최솟값은 행렬 $G$ 의 성분에 대해 기울기가 $1$ 이하인 함수이므로, [Gauss 등주부등식](gaussian-isoperimetric-inequality.md)의 집중 결과에서 평균보다 $t$ 이상 작을 확률이 $e^{-t^2/2}$ 이하다. $t=a_m-w(S)$ 로 둔다[^4].

$S$ 가 $k$ 차원 부분공간과 단위구면의 교집합이면 조건은 $a_k\lt a_m$, 곧 $k\lt m$ 이다. 여차원이 $m$ 인 무작위 부분공간이 $k$ 차원 부분공간을 $\lbrace 0\rbrace$ 에서만 만나는 것과 같은 조건이다. Gauss 폭은 일반 집합에서 차원 대신 쓰이는 크기다.

# 활용

- [압축 센싱](compressed-sensing.md). $\ell_1$ 노름 최소화가 $s$-희소 벡터 $x_0$ 를 정확히 복원하는 것은 측정 행렬의 영공간이 $x_0$ 에서 $\ell_1$ 노름을 줄이는 방향들의 원뿔을 $0$ 에서만 만나는 것과 같다. 이 원뿔과 단위구면의 교집합의 Gauss 폭의 제곱은 $2s\log(n/s)+\tfrac54 s$ 이하이므로, 그물 통과 정리에서 측정 수 $m\ge 2s\log(n/s)+\tfrac54 s+1$ 이면 높은 확률로 복원된다[^4].
- [Dvoretzky 정리](dvoretzky-theorem.md). Gordon 은 같은 비교로 고차원 볼록체에 거의 원인 단면이 있다는 정리의 차원을 $c\thinspace\varepsilon^2\log n$ 꼴로 얻었다[^1].
- 무작위 행렬의 조건수. 가장 큰 특이값과 가장 작은 특이값의 한계를 합치면 $m\times n$ Gauss 행렬의 조건수가 평균적으로 $(\sqrt m+\sqrt n)/(\sqrt m-\sqrt n)$ 정도다. $m=400$, $n=100$ 이면 $30/10=3$ 이다. [Marchenko–Pastur 법칙](marchenko-pastur.md)의 지지 구간의 끝점과 같은 값이다.
- 볼록 최적화의 정확한 성능. [볼록 Gauss 최소최대 정리](convex-gaussian-min-max-theorem.md)는 집합이 볼록일 때 Gordon 부등식의 반대 방향도 성립함을 보이고, 정규분포 측정을 쓴 정규화 회귀의 오차를 계산하는 데 쓰인다. 원래 문제의 최소최대를 변수가 몇 개뿐인 문제로 바꾸어 오차의 극한값을 구한다.

[^1]: Y. Gordon, "Some inequalities for Gaussian processes and applications", Israel Journal of Mathematics 50 (1985), 265–289.
[^2]: K. R. Davidson, S. J. Szarek, "Local operator theory, random matrices and Banach spaces", Handbook of the Geometry of Banach Spaces I (2001), 317–366.
[^3]: Y. Gordon, "On Milman's inequality and random subspaces which escape through a mesh in Rⁿ", Geometric Aspects of Functional Analysis (1986/87), Lecture Notes in Mathematics 1317 (1988), 84–106.
[^4]: V. Chandrasekaran, B. Recht, P. A. Parrilo, A. S. Willsky, "The convex geometry of linear inverse problems", Foundations of Computational Mathematics 12 (2012), 805–849, https://doi.org/10.1007/s10208-012-9135-7

# 연관 문서

## 선수지식

- [Slepian 보조정리](slepian-lemma.md)

## 더 알아보기

- [통계적 차원](statistical-dimension.md)
- [볼록 Gauss 최소최대 정리](convex-gaussian-min-max-theorem.md)

#probability #analysis #statistics
