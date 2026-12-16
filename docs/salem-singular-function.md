# Salem 특이 함수

# 개요

**Salem 특이 함수(Salem's singular function)** 는 공정하지 않은 동전을 던져 이진 소수의 각 숫자를 정할 때 그 수의 분포 함수로, 계속 증가하지만 거의 모든 점에서 기울기가 $0$ 인 함수다. de Rham 함수(de Rham function)라고도 부른다. 공정한 동전으로 숫자를 정하면 $\lbrack 0,1\rbrack$ 위의 균등분포가 나와 분포 함수가 $y=x$ 다. 앞면 확률을 $1/2$ 에서 조금만 바꾸면 분포 함수는 여전히 연속이고 순증가하지만, 증가가 길이 $0$ 인 집합 위에서만 일어나고 나머지 점에서는 평평하다.

# 직관

동전을 던져 뒷면이면 $0$, 앞면이면 $1$ 을 적어 이진 소수 $Y=0.b_1b_2b_3\cdots$ 를 만든다. 뒷면이 나올 확률을 $a$ 로 둔다. $Y\le 1/2$ 은 첫 숫자가 $0$ 이라는 사건과 같으므로 확률이 $a$ 다. $Y\le 1/4$ 은 처음 두 숫자가 $00$ 이라는 사건이므로 확률이 $a^2$ 이다.

$a=1/3$ 으로 두면 $P(Y\le 1/2)=1/3$, $P(Y\le 1/4)=1/9$ 이다. 길이 $1/4$ 인 구간 $\lbrack 0,1/4\rbrack$ 이 확률 $1/9$ 을, 길이 $1/4$ 인 구간 $\lbrack 3/4,1\rbrack$ 이 확률 $4/9$ 를 받는다. 구간을 잘게 나눌수록 같은 길이의 구간이 받는 확률의 차가 커진다.

[큰 수의 법칙](law-of-large-numbers.md)에 따라 동전을 던져 만든 $Y$ 는 확률 $1$ 로 숫자 가운데 $0$ 의 비율이 $a=1/3$ 이다. 반면 $\lbrack 0,1\rbrack$ 에서 균등하게 고른 수는 확률 $1$ 로 $0$ 의 비율이 $1/2$ 이다. $Y$ 의 확률은 길이가 $0$ 인 집합에 몰려 있고, 그 밖의 거의 모든 점에서 분포 함수는 늘지 않는다.

# 정의

$0\lt a\lt 1$ 에 대해 $b_1,b_2,\dots$ 를 $P(b_i=0)=a$, $P(b_i=1)=1-a$ 인 독립 확률변수로 두고, $b_i2^{-i}$ 를 $i=1$ 부터 끝없이 더한 값을 $Y$ 로 둔다. Salem 특이 함수는 $Y$ 의 분포 함수 $L_a(x)=P(Y\le x)$ 다[^1].

직관 절의 계산은 $L_{1/3}(1/2)=1/3$, $L_{1/3}(1/4)=1/9$ 이다. $a=1/2$ 이면 $Y$ 는 균등분포를 따르고 $L_{1/2}(x)=x$ 다.

$L_a$ 는 $0\le x\le 1$ 에서 다음 두 등식을 만족하는 유일한 유계 함수다[^2].

$$
\begin{gathered}
L_a\left(\frac x2\right)=a\thinspace L_a(x)\cr
L_a\left(\frac{1+x}2\right)=a+(1-a)L_a(x)
\end{gathered}
$$

첫째 등식은 첫 숫자가 $0$ 인 경우를, 둘째 등식은 첫 숫자가 $1$ 인 경우를 나눈 것이다.

# 성질

## 연속성과 순증가

$L_a$ 는 연속이고 순증가한다. 길이가 $2^{-n}$ 이고 왼쪽 끝이 $k/2^n$ 인 이진 구간은 처음 $n$ 숫자가 정해진 사건에 대응한다. 그 확률은 처음 $n$ 숫자에 든 $0$ 의 개수를 $j$ 로 두었을 때 $a^j(1-a)^{n-j}$ 다. 이 값은 양수이므로 어떤 구간에서도 $L_a$ 가 늘고, $n\to\infty$ 에서 $0$ 으로 가므로 한 점의 확률은 $0$ 이고 $L_a$ 는 연속이다.

## 특이성

$a\ne 1/2$ 이면 Lebesgue [측도](measure.md)에 대해 거의 모든 $x$ 에서 $L_a'(x)=0$ 이다[^1].

증명은 이진 숫자 가운데 $0$ 의 비율이 $a$ 인 수의 집합 $A$ 를 보는 데서 시작한다. 큰 수의 법칙에 따라 $P(Y\in A)=1$ 이고, 같은 법칙을 균등분포에 쓰면 $A$ 의 Lebesgue 측도는 $0$ 이다. 두 측도가 서로 겹치지 않는 집합에 몰려 있으므로 $Y$ 의 분포는 Lebesgue 측도에 대해 특이(singular)하고, 특이 측도의 분포 함수는 Lebesgue 측도로 거의 모든 점에서 도함수가 $0$ 이다.

[Cantor 집합](cantor-set.md)의 Cantor 함수도 거의 모든 점에서 기울기가 $0$ 이지만 Cantor 집합의 여집합 구간에서 상수이므로 순증가하지 않는다. $L_a$ 는 어떤 구간에서도 상수가 아니라는 점이 다르다.

## Takagi 함수와 연결

$L_a(x)$ 를 $a$ 로 미분해 $a=1/2$ 에 넣으면 [Takagi 함수](takagi-function.md) $T$ 의 두 배인 다음 등식이 나온다[^2].

$$
\left.\frac{\partial L_a(x)}{\partial a}\right\vert_{a=1/2}=2T(x)
$$

$x=1/2$ 에서 $L_a(1/2)=a$ 이므로 좌변은 $1$ 이고 $2T(1/2)=1$ 이다. $x=1/4$ 에서 $L_a(1/4)=a^2$ 의 도함수는 $2a=1$ 이고 $2T(1/4)=1$ 이다.

# 활용

- 특이 연속 분포의 예. 확률분포는 이산 부분, 밀도가 있는 부분, 연속이지만 밀도가 없는 부분으로 나뉘고, $L_a$ 는 셋째 부분의 예 가운데 지지집합이 구간 전체인 것이다.
- 동역학계. 이진 전개를 한 칸씩 미는 사상 $x\mapsto 2x\bmod 1$ 의 불변 측도 가운데 Lebesgue 측도와 다른 Bernoulli 측도의 분포 함수다.
- 다중프랙탈 해석. $Y$ 의 분포가 점마다 다른 국소 차원을 가지므로, 국소 차원별로 점의 집합을 나누어 그 [Hausdorff 차원](hausdorff-dimension.md)을 구하는 다중프랙탈 스펙트럼의 표준 예로 쓴다.

[^1]: R. Salem, "On some singular monotonic functions which are strictly increasing", Transactions of the American Mathematical Society 53 (1943), 427–439.
[^2]: G. de Rham, "Sur quelques courbes définies par des équations fonctionnelles", Rendiconti del Seminario Matematico Università e Politecnico di Torino 16 (1957), 101–113. Takagi 함수와 잇는 결과는 M. Hata, M. Yamaguti, "The Takagi function and its generalization", Japan Journal of Applied Mathematics 1 (1984), 183–199.

# 연관 문서

## 선수지식

- [Cantor 집합](cantor-set.md)
- [큰 수의 법칙](law-of-large-numbers.md)

## 더 알아보기

- [Minkowski 물음표 함수](minkowski-question-mark.md)

#measure_theory #probability #analysis
