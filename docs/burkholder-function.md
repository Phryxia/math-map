# Burkholder 함수

# 개요

**Burkholder 함수(Burkholder function)** 는 martingale 의 걸음마다 기댓값이 늘지 않는 두 변수 함수로, martingale 부등식을 가장 좋은 상수로 증명하는 데 쓰인다. 동전 던지기 내기에서 매 판 걸 돈의 부호를 지난 결과만 보고 바꾸면 최종 손익이 달라진다. 손익의 제곱 평균은 부호를 바꾸어도 그대로이지만, 네제곱 평균은 몇 배까지 커질 수 있는지가 문제가 된다.

이 함수는 지금까지의 원래 손익과 바꾼 손익의 쌍을 넣으면 값이 나오는 함수이고, 매 판의 기댓값이 늘지 않으므로 처음 값의 부호에서 최종 부등식이 나온다.

# 직관

[Martingale](martingales.md) 문서의 martingale 변환을 본다. 원래 손익 $f_n=\sum_{k\le n}d_k$ 와, 지난 결과로 정한 부호 $H_k\in\lbrace -1,1\rbrace$ 를 곱한 손익 $g_n=\sum_{k\le n}H_kd_k$ 를 견준다.

첫 판에 $\pm 1$ 을 반반으로 얻는다. 첫 판에 이겼으면 둘째 판은 확률 $1/3$ 로 $2$ 를 얻고 확률 $2/3$ 로 $1$ 을 잃으며, 졌으면 둘째 판을 하지 않는다. $f_2$ 는 확률 $1/6$ 로 $3$, $1/3$ 로 $0$, $1/2$ 로 $-1$ 이다. 둘째 판의 부호를 바꾼 $g_2$ 는 확률 $1/6$ 로 $-1$, $1/3$ 로 $2$, $1/2$ 로 $-1$ 이다.

제곱 평균은 $\mathbb E f_2^2=9/6+1/2=2$, $\mathbb E g_2^2=1/6+4/3+1/2=2$ 로 같다. 서로 다른 판의 손익을 곱한 것의 평균이 $0$ 이어서 제곱 평균이 판마다 $d_k^2$ 의 평균을 더한 것이고, 부호를 바꾸어도 $d_k^2$ 는 그대로이기 때문이다.

네제곱 평균은 $\mathbb E f_2^4=81/6+1/2=14$, $\mathbb E g_2^4=1/6+16/3+1/2=6$ 으로 다르다. 두 손익의 역할을 바꾸면 $\mathbb E g^4$ 가 $\mathbb E f^4$ 의 $14/6$ 배가 된다.

제곱의 경우를 다시 보면 $y^2-x^2$ 에 $(x,y)=(f_k,g_k)$ 를 넣은 값의 평균이 판마다 늘지 않고, 처음에는 $\lvert g_0\rvert\le\lvert f_0\rvert$ 이어서 $0$ 이하다. 그래서 $\mathbb E g_n^2\le\mathbb E f_n^2$ 이다.

네제곱에서 같은 일을 $y^4-81x^4$ 로 하려 하면 막힌다. $(x,y)=(0,10)$ 에서 $\pm 1$ 을 반반으로 얻는 한 판을 두면 이 값의 평균이 $10000$ 에서 $(14641-81+6561-81)/2=10520$ 으로 는다. 그래서 $y^4-81x^4$ 보다 크면서 평균이 판마다 늘지 않는 함수를 찾는다. 그런 함수가 Burkholder 함수다.

# 정의

$1\lt p\lt\infty$ 에서 다음과 같이 둔다.

$$
p^\ast=\max\Bigl(p,\frac{p}{p-1}\Bigr),\qquad V(x,y)=\lvert y\rvert^p-(p^\ast-1)^p\lvert x\rvert^p
$$

**Burkholder 함수** 는 다음 함수다[^1].

$$
U(x,y)=p\Bigl(1-\frac1{p^\ast}\Bigr)^{p-1}\bigl(\lvert y\rvert-(p^\ast-1)\lvert x\rvert\bigr)\bigl(\lvert x\rvert+\lvert y\rvert\bigr)^{p-1}
$$

$p=2$ 이면 $p^\ast=2$ 이고 다음이 나온다. 직관 절의 제곱 계산이 이 경우다.

$$
U(x,y)=(\lvert y\rvert-\lvert x\rvert)(\lvert x\rvert+\lvert y\rvert)=y^2-x^2=V(x,y)
$$

$p=4$ 이면 $p^\ast=4$ 이고 다음이다.

$$
U(x,y)=\frac{27}{16}\bigl(\lvert y\rvert-3\lvert x\rvert\bigr)\bigl(\lvert x\rvert+\lvert y\rvert\bigr)^3
$$

$(0,10)$ 에서 $U=27\cdot 10^4/16=16875$ 로 $V=10^4$ 보다 크다.

# 성질

## 세 조건

$U$ 는 다음 세 조건을 만족한다[^1].

- 위에서 누른다. 모든 $(x,y)$ 에서 $V(x,y)\le U(x,y)$.
- 처음에 $0$ 이하다. $\lvert y\rvert\le\lvert x\rvert$ 이면 $U(x,y)\le 0$.
- 걸음마다 늘지 않는다. $\lvert k\rvert\le\lvert h\rvert$ 이면 다음이 성립한다.

$$
U(x+h,y+k)\le U(x,y)+U_x(x,y)\thinspace h+U_y(x,y)\thinspace k
$$

둘째 조건은 $p^\ast-1\ge 1$ 이어서 $\lvert y\rvert-(p^\ast-1)\lvert x\rvert\le\lvert y\rvert-\lvert x\rvert\le 0$ 인 데서 나온다. 셋째 조건은 $\lvert k\rvert\le\lvert h\rvert$ 인 방향 $(h,k)$ 마다 $t\mapsto U(x+th,y+tk)$ 가 오목하다는 것과 같다. $U$ 가 미분되지 않는 $x=0$ 이나 $y=0$ 에서는 $U_x,U_y$ 자리에 적당한 기울기를 넣는다.

## 날카로운 변환 부등식

정리(Burkholder)[^1]. $f$ 가 martingale 이고 $H_k$ 가 예측 가능하며 $\lvert H_k\rvert\le 1$ 이면 $g=H\cdot f$ 에 대해 다음이 성립하고, 상수 $p^\ast-1$ 은 더 줄일 수 없다.

$$
\Vert g_n\Vert_p\le(p^\ast-1)\Vert f_n\Vert_p
$$

증명의 요지. 셋째 조건에 $(x,y)=(f_{k-1},g_{k-1})$, $h=d_k$, $k=H_kd_k$ 를 넣고 $\mathcal F_{k-1}$ 에 대한 조건부 기댓값을 취한다. $U_x,U_y,H_k$ 는 $\mathcal F_{k-1}$ 가측이고 $\mathbb E\lbrack d_k\mid\mathcal F_{k-1}\rbrack=0$ 이므로 일차항이 사라져 $\mathbb E\thinspace U(f_k,g_k)\le\mathbb E\thinspace U(f_{k-1},g_{k-1})$ 이다. 처음에는 $\lvert g_0\rvert\le\lvert f_0\rvert$ 이므로 둘째 조건에서 $\mathbb E\thinspace U(f_0,g_0)\le 0$ 이다. 첫째 조건과 합치면 $\mathbb E\thinspace V(f_n,g_n)\le 0$ 이고, 이것이 부등식이다.

[Burkholder–Davis–Gundy 부등식](burkholder-davis-gundy-inequality.md) 문서의 1 보다 큰 $p$ 절은 이 정리를 써서 2차 변동과 최댓값을 견준다.

## 함수가 있을 조건

세 조건을 만족하는 함수가 하나라도 있으면 같은 증명이 부등식을 준다. 역으로 부등식이 상수 $\beta$ 로 성립하면, 출발점 $(x,y)$ 에서 시작하는 모든 쌍 $(f,g)$ 에 걸친 $\mathbb E\thinspace V\_\beta(f_n,g_n)$ 의 상한이 세 조건을 만족한다. 여기서 $V\_\beta$ 는 $V$ 의 $p^\ast-1$ 자리에 $\beta$ 를 넣은 함수이고, 세 조건도 $V$ 대신 $V\_\beta$ 로 읽는다. 그래서 가장 좋은 상수는 그런 함수가 있는 가장 작은 $\beta$ 이고, 그 함수를 찾는 일은 오목성 조건이 붙은 경계값 문제다[^1].

# 활용

- [Schauder 기저](schauder-bases.md)의 Haar 계. $L^p\lbrack 0,1)$ $(1\lt p\lt\infty)$ 에서 Haar 계수의 부호를 바꾸는 것은 이진 여과에 대한 martingale 변환이므로, Haar 계의 무조건 상수가 정확히 $p^\ast-1$ 이다[^1].
- [Beurling 변환](beurling-transform.md)의 노름. 평면의 Beurling 변환을 [Brown 운동](brownian-motion.md)의 martingale 변환의 조건부 기댓값으로 적으면, 이 부등식의 연속시간 판본에서 $L^p$ 노름이 $4(p^\ast-1)$ 이하로 나온다[^2]. 노름이 $p^\ast-1$ 이라는 것이 Iwaniec 추측이다.
- 조화해석의 Bellman 함수 방법(Bellman function method). 가중치 부등식이나 이진 작용소의 부등식에서 걸음마다 늘지 않는 함수를 찾아 상수를 정하는 같은 방법이다.

[^1]: D. L. Burkholder, "Boundary value problems and sharp inequalities for martingale transforms", Annals of Probability 12 (1984), 647–702.
[^2]: R. Bañuelos, G. Wang, "Sharp inequalities for martingales with applications to the Beurling–Ahlfors and Riesz transforms", Duke Mathematical Journal 80 (1995), 575–600.

# 연관 문서

## 선수지식

- [Burkholder–Davis–Gundy 부등식](burkholder-davis-gundy-inequality.md)

## 더 알아보기

- [차등 종속](differential-subordination.md)

#probability #analysis #functional_analysis
