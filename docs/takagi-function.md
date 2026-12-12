# Takagi 함수

# 개요

**Takagi 함수(Takagi function)** 는 꺾은선 모양의 톱니를 높이와 폭을 절반씩 줄여 가며 끝없이 더한 함수로, 모든 점에서 연속이고 어느 점에서도 미분 가능하지 않다. 그래프가 흰 푸딩을 닮아 blancmange 곡선(blancmange curve)이라고도 부른다. [Weierstrass 함수](weierstrass-function.md)는 코사인을 더해 같은 성질을 얻지만 증명에 삼각함수의 계산이 든다. Takagi 함수는 더하는 조각이 기울기 $\pm 1$ 인 선분뿐이어서, 미분 불가능성을 정수 기울기의 덧셈만으로 확인할 수 있다.

# 직관

$s(x)$ 를 $x$ 에서 가장 가까운 정수까지의 거리로 둔다. $s$ 는 정수에서 $0$, 반정수에서 $1/2$ 이 되는 톱니이고 기울기는 $1$ 아니면 $-1$ 이다. 이 톱니를 가로로 절반, 세로로 절반씩 줄인 것을 차례로 더한다.

$$
s(x)+\frac{s(2x)}{2}+\frac{s(4x)}{4}+\frac{s(8x)}{8}+\cdots
$$

$n$ 번째 톱니의 높이는 $1/2^{n+1}$ 이므로 모두 더해도 $1$ 을 넘지 않는다. $x=1/3$ 에서는 $s(1/3)=1/3$, $s(2/3)=1/3$, $s(4/3)=1/3$ 이다. $2^n/3$ 의 소수 부분은 늘 $1/3$ 이나 $2/3$ 이라 가장 가까운 정수까지의 거리가 $1/3$ 이므로, 모든 $s(2^n/3)$ 이 $1/3$ 이고 값은 다음과 같다.

$$
\frac13\left(1+\frac12+\frac14+\cdots\right)=\frac23
$$

기울기는 줄어들지 않는다. 각 톱니는 줄인 뒤에도 기울기가 $\pm 1$ 이므로 톱니 $N$ 개를 더한 꺾은선의 기울기는 $\pm 1$ 을 $N$ 개 더한 정수다. $0$ 의 바로 오른쪽에서는 모든 톱니가 올라가므로 기울기가 $N$ 이고, 톱니를 더할수록 끝없이 커진다.

# 정의

Takagi 함수는 다음 함수다[^1].

$$
T(x)=\sum_{n=0}^{\infty}\frac{s(2^nx)}{2^n},\qquad s(x)=\min_{k\in\mathbb Z}\vert x-k\vert
$$

$s$ 의 주기가 $1$ 이므로 $T$ 도 주기가 $1$ 이고, $\lbrack 0,1\rbrack$ 에서의 값으로 정해진다. 직관 절의 계산대로 $T(1/3)=2/3$ 이다. $T(0)=0$ 이다. $x=1/2$ 에서는 $s(1/2)=1/2$ 이고 그 뒤 톱니는 정수에서 재어 $0$ 이라 $T(1/2)=1/2$ 이다. $x=1/4$ 에서는 $s(1/4)=1/4$ 와 $s(1/2)/2=1/4$ 만 남아 $T(1/4)=1/2$ 이다.

**이진 구간(dyadic interval)** 은 정수 $k$ 와 $n\ge 0$ 에 대해 $\lbrack k/2^n,(k+1)/2^n\rbrack$ 꼴의 구간이다. $j\ge n$ 이면 $2^j\cdot k/2^n$ 이 정수이므로 $j$ 번째 톱니는 이진 구간의 두 끝점에서 모두 $0$ 이다.

# 성질

## 연속성

$0\le s(2^nx)/2^n\le 1/2^{n+1}$ 이고 이 상한의 합이 수렴하므로, [균등수렴](uniform-convergence.md)의 Weierstrass M 판정법(Weierstrass M-test)에 따라 급수는 균등수렴한다. 연속인 꺾은선의 균등극한이므로 $T$ 는 연속이다.

## 미분 불가능성

$T$ 는 어느 점에서도 미분 가능하지 않다[^1].

증명의 요지. 점 $x$ 를 고정하고, $n$ 마다 $x$ 를 포함하는 길이 $2^{-n}$ 인 이진 구간 $\lbrack u_n,v_n\rbrack$ 을 잡는다. 번호가 $n$ 이상인 톱니는 두 끝점에서 $0$ 이므로 할선의 기울기는 처음 $n$ 개 톱니의 기울기의 합이다.

$$
\frac{T(v_n)-T(u_n)}{v_n-u_n}=\sum_{j=0}^{n-1}\varepsilon_j,\qquad \varepsilon_j\in\lbrace -1,1\rbrace
$$

$j\lt n$ 인 톱니는 이 구간 위에서 선분이고, 그 기울기 $\varepsilon_j$ 는 $n$ 이 커져도 바뀌지 않는다. 그래서 $n+1$ 번째 할선의 기울기는 $n$ 번째 것에 $\pm 1$ 을 더한 값이고, 이웃한 두 값의 차가 늘 $1$ 이므로 할선의 기울기는 수렴하지 않는다.

$T$ 가 $x$ 에서 미분 가능하다면, $u_n\le x\le v_n$ 이고 $v_n-u_n\to 0$ 인 할선의 기울기는 $T'(x)$ 로 수렴해야 한다. 할선의 기울기는 $x$ 에서의 왼쪽 차분몫과 오른쪽 차분몫을 구간 길이의 비로 가중평균한 값이기 때문이다. $\lambda=(v_n-x)/(v_n-u_n)$ 이라 하면 다음이다.

$$
\begin{aligned}
\frac{T(v_n)-T(u_n)}{v_n-u_n}&=\lambda\frac{T(v_n)-T(x)}{v_n-x}\cr
&\quad+(1-\lambda)\frac{T(x)-T(u_n)}{x-u_n}
\end{aligned}
$$

두 차분몫이 $T'(x)$ 로 가면 가중평균도 그렇다. 이것과 어긋나므로 $T$ 는 $x$ 에서 미분 가능하지 않다.

## 연속성의 정도

$0\lt\vert x-y\vert=\delta\le 1/2$ 이면 다음이 성립한다.

$$
\vert T(x)-T(y)\vert\le\delta\left(\log_2\frac1\delta+2\right)
$$

증명의 요지. $2^{-N}\le\delta\lt 2^{-N+1}$ 인 $N$ 을 잡는다. 처음 $N$ 개 톱니는 기울기가 $\pm 1$ 이라 차가 각각 $\delta$ 이하이고 합이 $N\delta$ 이하다. 나머지 톱니는 값이 $0$ 과 $1/2^{n+1}$ 사이라 차가 각각 $1/2^{n+1}$ 이하이고, $n\ge N$ 에서 더하면 $2^{-N}\le\delta$ 이하다. $N\le\log_2(1/\delta)+1$ 이므로 위 부등식이 나온다.

그래서 $T$ 는 $1$ 보다 작은 모든 지수 $\alpha$ 에 대해 $\vert T(x)-T(y)\vert\le C\vert x-y\vert^{\alpha}$ 를 만족하지만 Lipschitz 연속은 아니다. 그래프의 [Hausdorff 차원](hausdorff-dimension.md)은 $1$ 이다. Hölder 지수가 $1$ 보다 작은 Weierstrass 함수의 그래프가 $1$ 보다 큰 차원을 갖는 것과 다르다.

## 자기 아핀성과 최댓값

$0\le x\le 1$ 에서 다음 두 등식이 성립한다.

$$
T\left(\frac x2\right)=\frac x2+\frac{T(x)}2,\qquad T(1-x)=T(x)
$$

첫째 등식은 번호를 하나 당겨 쓰면 나온다.

$$
\begin{aligned}
T\left(\frac x2\right)&=s\left(\frac x2\right)+\sum_{n\ge 1}\frac{s(2^{n-1}x)}{2^n}\cr
&=\frac x2+\frac{T(x)}{2}
\end{aligned}
$$

$0\le x/2\le 1/2$ 이라 $s(x/2)=x/2$ 이기 때문이다. 둘째 등식은 $s$ 가 짝함수이고 주기가 $1$ 이라 $s(2^n(1-x))=s(-2^nx)=s(2^nx)$ 인 데서 나온다. 따라서 $\lbrack 0,1/2\rbrack$ 위의 그래프는 전체 그래프를 가로세로 절반으로 줄이고 직선 $y=x/2$ 만큼 들어 올린 것이다.

$T$ 의 최댓값은 $2/3$ 이고, $x=1/3$ 이 최댓값을 갖는 점 가운데 하나다[^2]. 최댓값을 갖는 점 전체는 Hausdorff 차원이 $1/2$ 인 Cantor 형 집합이다[^2].

# 활용

- 미분 불가능한 연속함수의 교재 예. 할선의 기울기가 정수의 합으로 적히므로 해석학 교재에서 Weierstrass 함수 대신 첫 예로 쓴다.
- 이진 자릿수의 합. $0$ 부터 $n-1$ 까지의 정수를 이진법으로 적었을 때 나오는 $1$ 의 개수의 합은 $\frac12 n\log_2 n$ 과 차이가 나고, 그 차이가 Takagi 함수로 적힌다[^3].
- 공정하지 않은 동전의 분포 함수. 앞면 확률이 $p$ 인 동전의 이진 자릿수로 만든 수의 분포 함수를 $p$ 로 미분해 $p=1/2$ 에서 값을 구하면 Takagi 함수의 상수배가 나온다[^2].
- [Brown 운동](brownian-motion.md)의 Lévy 구성. 이진 구간의 가운데 점에 톱니를 더해 가며 경로를 만드는 구성이 Takagi 함수의 구성과 같은 꼴이고, 톱니의 높이를 정규분포를 따르는 무작위 값으로 바꾼 것이다.

[^1]: T. Takagi, "A simple example of the continuous function without derivative", Proceedings of the Physico-Mathematical Society of Japan 1 (1903), 176–177.
[^2]: J. C. Lagarias, "The Takagi function and its properties", RIMS Kôkyûroku Bessatsu B34 (2012), 153–189.
[^3]: J. R. Trollope, "An explicit expression for binary digital sums", Mathematics Magazine 41 (1968), 21–25.

# 연관 문서

## 선수지식

- [Weierstrass 함수](weierstrass-function.md)

## 더 알아보기

아직 연결한 문서가 없다.

#analysis #combinatorics #probability
