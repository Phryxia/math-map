# Sidorenko 추측

# 개요

**Sidorenko 추측(Sidorenko's conjecture)** 은 간선 밀도가 같은 그래프 가운데 무작위 그래프가 이분그래프 $H$ 의 사본을 가장 적게 담는다는 추측이다. 간선이 확률 $p$ 로 독립으로 놓인 그래프에서는 $H$ 의 간선이 모두 놓일 확률이 $p^{\vert E(H)\vert}$ 인데, 밀도가 $p$ 인 다른 그래프가 간선을 몰아 놓아 $H$ 를 이보다 적게 담을 수 있는지가 문제다. 추측은 $H$ 가 이분그래프이면 어떤 그래프도 이 값보다 적게 담지 못한다고 주장한다.

# 직관

간선 밀도가 $p$ 인 그래프에 고정 그래프 $H$ 의 사본이 몇 개 있는지 세려고 한다. 간선이 확률 $p$ 로 독립으로 놓인 그래프라면 $H$ 의 간선 $\vert E(H)\vert$ 개가 모두 놓일 확률이 $p^{\vert E(H)\vert}$ 이므로, $H$ 의 정점을 아무렇게나 그래프의 정점으로 보냈을 때 $H$ 의 간선이 모두 그래프의 간선으로 가는 비율이 그 값이다. 밀도 $p$ 인 다른 그래프에서 이 값보다 적게 담을 수 있는지 묻는다.

$H$ 가 삼각형이면 적게 담을 수 있다. 양쪽이 각각 절반인 완전이분그래프는 $p=1/2$ 인데 삼각형 밀도가 $0$ 이고 $p^3=1/8$ 보다 작다. 홀수 사이클은 어느 것이나 이분그래프에서 밀도가 $0$ 이므로 같은 반례가 된다.

$H$ 가 간선 두 개를 이은 경로이면 적게 담을 수 없다. 큰 그래프의 극한을 [그래폰](graphons.md) $W$ 로 쓰고, $W$ 의 점 $x$ 마다 $W(x,y)$ 를 $y$ 에 대해 적분한 값을 $d(x)$ 로 둔다. 그러면 경로의 밀도는 $d^2$ 의 적분이고, 간선 밀도 $p$ 는 $d$ 의 적분이다. [Cauchy–Schwarz 부등식](cauchy-schwarz.md)으로 다음이 나오므로 경로의 밀도는 $p^2$ 이상이다.

$$
\int_0^1d(x)^2\thinspace dx\ge\left(\int_0^1d(x)\thinspace dx\right)^2=p^2
$$

같은 계산이 어느 이분그래프 $H$ 에서나 되는지가 추측의 내용이다. 홀수 사이클이 없다는 조건은 반례를 막는 데 필요하고, 그것으로 충분한지는 $H$ 마다 따로 묻는다.

# 정의

## Sidorenko 성질

유한 단순그래프 $H$ 가 **Sidorenko 성질(Sidorenko property)** 을 갖는다는 것은 모든 그래폰 $W$ 에 대해 다음이 성립하는 것이다.

$$
t(H,W)\ge t(K_2,W)^{\vert E(H)\vert}
$$

여기서 $t(H,W)$ 는 $H$ 의 준동형 밀도(homomorphism density)이고, $t(K_2,W)$ 는 $W$ 를 $\lbrack 0,1\rbrack^2$ 에서 적분한 간선 밀도다. 상수 그래폰 $W\equiv p$ 에서는 $t(H,W)=p^{\vert E(H)\vert}$ 이므로 모든 $H$ 에서 등호가 성립한다. 직관 절의 경로는 Sidorenko 성질을 갖고, 삼각형은 갖지 않는다.

## Sidorenko 추측

모든 이분그래프가 Sidorenko 성질을 갖는다는 진술을 Sidorenko 추측이라 한다. 직관 절의 반례가 보이듯 이분그래프라는 조건은 없앨 수 없다.

## 차수함수

그래폰 $W$ 의 **차수함수(degree function)** 는 다음 함수다.

$$
d_W(x)=\int_0^1W(x,y)\thinspace dy
$$

$d_W$ 를 $\lbrack 0,1\rbrack$ 에서 적분하면 $t(K_2,W)$ 다. 직관 절의 완전이분그래프의 극한 $W$ 에서는 모든 $x$ 에서 $d_W(x)=1/2$ 다.

# 성질

## 이분성

홀수 사이클을 담는 $H$ 는 Sidorenko 성질을 갖지 않는다.

증명의 요지. $W$ 를 $\lbrack 0,1/2\rbrack\times\lbrack 1/2,1\rbrack$ 과 그 대칭 위치에서 $1$, 나머지에서 $0$ 인 그래폰으로 잡는다. 이 $W$ 는 이분그래프의 극한이므로 홀수 사이클의 밀도가 $0$ 이고, $H$ 가 홀수 사이클을 담으면 $t(H,W)=0$ 이다. 간선 밀도는 $1/2$ 이므로 우변이 양수이고 부등식이 깨진다.

## 나무

모든 나무는 Sidorenko 성질을 갖는다.

증명의 요지. 별 $K_{1,m}$ 에서는 $x\mapsto x^m$ 이 볼록이므로 [Jensen 부등식](jensen-inequality.md)으로 다음이 나온다.

$$
t(K_{1,m},W)=\int_0^1d_W(x)^m\thinspace dx\ge\left(\int_0^1d_W(x)\thinspace dx\right)^m=t(K_2,W)^m
$$

일반 나무는 뿌리를 정해 잎 쪽 간선부터 차례로 적분하고 단계마다 같은 볼록성을 쓴다. 단계마다 간선 하나가 인자 $t(K_2,W)$ 하나를 내놓는다.

## 짝수 사이클

모든 $k\ge 2$ 에 대해 $C_{2k}$ 는 Sidorenko 성질을 갖는다.

증명의 요지. $W$ 를 $L^2\lbrack 0,1\rbrack$ 위의 적분 연산자 $T_W$ 로 본다. $T_Wf$ 는 $W(x,y)f(y)$ 를 $y$ 에 대해 적분한 함수다. 이 연산자가 자기수반 Hilbert–Schmidt 이므로 [고윳값](eigenvalues.md) $\lambda_1,\lambda_2,\dots$ 과 정규직교 고유함수 $f_1,f_2,\dots$ 를 갖고, 다음이 성립한다.

$$
t(C_{2k},W)=\sum_i\lambda_i^{2k}
$$

$c_i=\langle f_i,1\rangle^2$ 으로 두면 $c_i$ 들의 합은 $1$ 이하이고, $c_i\lambda_i$ 들의 합은 $t(K_2,W)$ 다. $x\mapsto x^{2k}$ 가 볼록이므로 Jensen 부등식으로 다음이 나온다.

$$
\sum_i\lambda_i^{2k}\ge\sum_ic_i\lambda_i^{2k}\ge\left(\sum_ic_i\lambda_i\right)^{2k}=t(K_2,W)^{2k}
$$

홀수 사이클에서는 $x\mapsto x^{2k+1}$ 이 볼록하지 않고 음의 고윳값이 합을 깎으므로 이 논법이 막힌다.

## 완전이분그래프

모든 $m,n\ge 1$ 에 대해 $K_{m,n}$ 은 Sidorenko 성질을 갖는다.

증명의 요지. 한쪽 정점 $n$ 개에 대해 먼저 적분하면 다음과 같다.

$$
t(K_{m,n},W)=\int_{\lbrack 0,1\rbrack^m}\left(\int_0^1\prod_{j=1}^mW(x_j,y)\thinspace dy\right)^n\prod_jdx_j
$$

안쪽 적분을 $g(x_1,\dots,x_m)$ 이라 하면 $x\mapsto x^n$ 의 볼록성으로 $g^n$ 의 적분이 $g$ 의 적분의 $n$ 제곱 이상이고, $g$ 의 적분은 $t(K_{m,1},W)$ 다. $K_{m,1}$ 은 별이므로 위 정리가 $t(K_{m,1},W)\ge t(K_2,W)^m$ 을 준다. 그래서 $t(K_{m,n},W)\ge t(K_2,W)^{mn}$ 이다.

## 지배 정점을 갖는 이분그래프

이분그래프 $H$ 의 한쪽 부분에 다른 쪽 전체와 인접한 정점이 있으면 $H$ 는 Sidorenko 성질을 갖는다[^1].

증명의 요지. 그 정점을 적분의 바깥에 두면 나머지 정점들이 그 정점의 이웃 분포에 대해 조건부로 놓이고, 조건부 측도에 대해 $H$ 에서 그 정점을 뺀 그래프의 밀도를 재는 꼴이 된다. 조건부 밀도에 Jensen 부등식과 귀납법을 적용한다.

## 등식의 경우

$m\ge 2$ 인 별 $K_{1,m}$ 에서 $t(K_{1,m},W)=t(K_2,W)^m$ 인 것은 $d_W$ 가 거의 모든 곳에서 상수인 것과 같다. $k\ge 2$ 일 때 $C_{2k}$ 에서 $t(C_{2k},W)=t(K_2,W)^{2k}$ 인 것은 $W$ 가 거의 모든 곳에서 상수인 것과 같다.

증명의 요지. 별에서는 $x\mapsto x^m$ 에 대한 Jensen 부등식의 등식 조건이 $d_W$ 의 상수성이다. 짝수 사이클에서는 위 첫째 부등식의 등식이 $c_i\lt 1$ 인 모든 $i$ 에서 $\lambda_i=0$ 을 요구하고, 둘째 부등식의 등식이 남은 고윳값을 하나로 묶는다. 그러면 $T_W$ 가 상수함수 방향의 계수 하나뿐인 핵이 되어 $W$ 가 상수다.

# 활용

- 극단 그래프 이론. $H$ 가 Sidorenko 성질을 가지면 간선 밀도 $p$ 인 그래프에서 $H$ 의 사본 수를 $p^{\vert E(H)\vert}$ 보다 줄일 수 없으므로, 사본 수의 최솟값을 무작위 그래프가 준다.
- 준무작위성(quasirandomness). 짝수 사이클의 등식 조건이 밀도 하나로 상수 그래폰을 가려낸다. $C_4$ 의 밀도가 $t(K_2,W)^4$ 에 가까운 것으로 그래폰이 상수에 가까운지 판정하는 것이 이 부등식의 정량적 꼴이다.
- [공통 그래프](common-graphs.md). $H$ 가 Sidorenko 성질을 가지면 모든 $W$ 에 대해 $t(H,W)+t(H,1-W)\ge 2^{1-\vert E(H)\vert}$ 가 성립한다. 두 색으로 칠한 그래프에서 단색 $H$ 의 사본 수를 무작위 색칠보다 줄일 수 없다는 뜻이고, [Ramsey 이론](ramsey-theory.md)이 단색 사본의 존재를 묻는 데 비해 이 부등식은 단색 사본의 개수에 하한을 준다.
- 정규성 보조정리. [Szemerédi 정규성 보조정리](szemeredi-regularity-lemma.md)의 셈 보조정리는 정규 쌍에서 밀도의 곱으로 사본 수를 세는데, Sidorenko 성질은 정규성 없이 전체 밀도만으로 같은 방향의 하한을 준다.

[^1]: D. Conlon, J. Fox, B. Sudakov, "An approximate version of Sidorenko's conjecture", Geom. Funct. Anal. 20 (2010), 1354–1366.

# 연관 문서

## 선수지식

- [그래폰](graphons.md)

## 더 알아보기

- [공통 그래프](common-graphs.md)

#combinatorics #graph_theory #analysis
