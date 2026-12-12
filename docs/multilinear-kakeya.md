# 다중선형 Kakeya 부등식

# 개요

**다중선형 Kakeya 부등식(multilinear Kakeya inequality)** 은 방향이 서로 충분히 다른 관(tube)의 묶음 $n$ 개가 $\mathbb R^n$ 에서 함께 겹치는 양을 각 묶음의 관 개수로 누르는 부등식이다. 평면에서 가로에 가까운 띠 $N$ 개와 세로에 가까운 띠 $N$ 개를 그리면, 두 방향의 띠가 만나는 곳은 띠 한 쌍마다 넓이가 유한한 평행사변형 하나라서 겹친 넓이의 합이 $N^2$ 의 상수배 이하다. 같은 방향의 띠 $N$ 개는 모두 한 자리에 포갤 수 있어 이런 상한이 없다.

이 부등식은 방향이 다르다는 조건만으로 고차원에서도 같은 꼴의 상한을 주고, 방향 조건이 없는 [Kakeya 극대함수](kakeya-maximal-function.md)의 추측 대신 증명된 도구로 쓰인다.

# 직관

평면에서 너비 $1$ 인 무한한 띠의 묶음 $\mathbb T\_1$, $\mathbb T\_2$ 를 둔다. $\mathbb T\_1$ 의 띠는 가로축과 $10^\circ$ 안의 각을 이루고, $\mathbb T\_2$ 의 띠는 세로축과 $10^\circ$ 안의 각을 이룬다. 점 $x$ 를 덮는 $\mathbb T\_j$ 의 띠의 개수를 $F\_j(x)$ 라 하면 다음이 성립한다.

$$
\int_{\mathbb R^2}F_1F_2\thinspace dx=\sum_{T_1\in\mathbb T_1,\thinspace T_2\in\mathbb T_2}\lvert T_1\cap T_2\rvert
$$

두 띠가 이루는 각은 $70^\circ$ 이상이므로 $T\_1\cap T\_2$ 는 넓이가 $1/\sin 70^\circ\approx 1.06$ 이하인 평행사변형이다. 그래서 적분은 $1.06\thinspace\lvert\mathbb T\_1\rvert\lvert\mathbb T\_2\rvert$ 이하다.

$\mathbb R^3$ 에서 세 묶음이 각각 $x\_1$, $x\_2$, $x\_3$ 축과 평행한 경우를 본다. $x\_1$ 축과 평행한 관의 단면을 원판 대신 단위 정사각형으로 잡으면 관은 $x\_2x\_3$ 평면의 단위 정사각형 위에 세운 기둥이므로, $F\_1(x)$ 는 $(x\_2,x\_3)$ 만의 함수이고 그 적분은 관의 개수다. 나머지도 같으므로 [Brascamp–Lieb 부등식](brascamp-lieb-inequality.md)의 특수한 경우인 Loomis–Whitney 부등식에서 다음이 나온다.

$$
\int_{\mathbb R^3}(F_1F_2F_3)^{1/2}\thinspace dx\le\bigl(\lvert\mathbb T_1\rvert\lvert\mathbb T_2\rvert\lvert\mathbb T_3\rvert\bigr)^{1/2}
$$

관이 축에서 조금씩 기울면 $F\_j$ 가 더는 두 좌표만의 함수가 아니어서 Loomis–Whitney 부등식을 쓸 수 없다. 다중선형 Kakeya 부등식은 기울기가 작은 상수 이하이면 같은 꼴의 상한이 상수배를 빼고 남는다는 진술이다.

# 정의

## 횡단하는 관의 묶음

$\mathbb R^n$ 의 **관(tube)** 은 직선에서 거리가 $1/2$ 이하인 점 전체다. 관의 묶음 $\mathbb T\_1,\dots,\mathbb T\_n$ 이 있고 $\mathbb T\_j$ 의 관의 방향이 표준 기저벡터 $e\_j$ 와 각 $c\_n$ 이하를 이루면 이 묶음들을 **횡단(transversal)** 한다고 한다. $c\_n$ 은 $n$ 에만 의존하는 작은 양수다. 점 $x$ 를 덮는 $\mathbb T\_j$ 의 관의 개수를 다음으로 쓴다.

$$
F_j(x)=\sum_{T\in\mathbb T_j}1_T(x)
$$

## 다중선형 Kakeya 부등식

횡단하는 묶음들에 대해 다음 부등식을 **다중선형 Kakeya 부등식** 이라 한다.

$$
\int_{\mathbb R^n}\prod_{j=1}^{n}F_j(x)^{1/(n-1)}\thinspace dx\le C_n\prod_{j=1}^{n}\lvert\mathbb T_j\rvert^{1/(n-1)}
$$

직관 절의 평면 계산은 $n=2$ 이고, 단면을 정사각형으로 잡은 $\mathbb R^3$ 의 축에 평행한 관은 $n=3$ 이고 상수 $1$ 로 성립한다.

# 성질

## Bennett–Carbery–Tao 정리와 Guth 의 끝점

Bennett, Carbery, Tao 는 반지름 $R$ 인 공 위의 적분에 대해 모든 $\varepsilon\gt 0$ 마다 상수가 $C\_{n,\varepsilon}R^\varepsilon$ 인 부등식을 증명했다.[^1] 증명의 요지. 관을 조금씩 돌리는 연속 변형을 따라 좌변이 거의 줄지 않는다는 것을 열 방정식의 단조성으로 보이고, 축에 평행한 경우의 Loomis–Whitney 부등식으로 옮긴다.

Guth 는 $R^\varepsilon$ 손실 없이 상수 $C\_n$ 으로 부등식을 증명했다.[^2] 증명은 관의 합집합 위에서 작게 휘는 다항식의 영점 집합을 만들고, 각 관이 그 영점 집합을 지나는 양을 세는 다항식 방법이다.

## 지수 1/(n−1) 의 뜻

모든 $\mathbb T\_j$ 가 관 $N$ 개씩이고 각 묶음이 한 점 근처를 지나면 좌변의 적분은 단위 부피에서 $N^{n/(n-1)}$ 이다. 우변도 $N^{n/(n-1)}$ 이므로 지수 $1/(n-1)$ 은 척도를 맞춘 값이다. 묶음 하나만 쓴 적분은 관 하나의 부피가 무한해서 무한하고, 곱으로 쓰면 서로 다른 방향의 관 $n$ 개가 만나는 유한한 부피만 적분에 남는다.

## 이음점 문제

$\mathbb R^3$ 의 직선 $L$ 개 가운데, 같은 평면에 있지 않은 세 직선이 지나는 점을 **이음점(joint)** 이라 한다. 이음점의 개수는 $CL^{3/2}$ 이하다.[^3] 정수 격자 $\lbrace 1,\dots,m\rbrace^3$ 의 축에 평행한 직선 $3m^2$ 개는 이음점이 $m^3$ 개이므로 지수 $3/2$ 은 최선이다. 이 문제의 증명과 Guth 의 끝점 증명은 같은 다항식 방법을 쓴다.

# 활용

- [분리 부등식](decoupling-inequality.md). Bourgain–Demeter 증명은 진동수가 서로 다른 방향의 조각에 놓인 성분들의 곱을 이 부등식으로 누른다.
- 다중선형 제한 부등식. [Fourier 제한 추측](fourier-restriction-conjecture.md)의 다중선형 판본이 이 부등식에서 유도되고, Bourgain–Guth 는 이것을 선형 제한 추정으로 옮겨 부분 결과를 얻었다.
- Kakeya 집합의 차원. 다중선형 판본을 축척마다 쓰는 논법으로 Kakeya 극대함수 추측의 부분 결과를 얻는다.

[^1]: J. Bennett, A. Carbery, and T. Tao, "On the multilinear restriction and Kakeya conjectures", *Acta Mathematica* 196 (2006), 261–302.
[^2]: L. Guth, "The endpoint case of the Bennett–Carbery–Tao multilinear Kakeya conjecture", *Acta Mathematica* 205 (2010), 263–286.
[^3]: L. Guth and N. H. Katz, "Algebraic methods in discrete analogs of the Kakeya problem", *Advances in Mathematics* 225 (2010), 2828–2839.

# 연관 문서

## 선수지식

- [Kakeya 극대함수](kakeya-maximal-function.md)
- [Brascamp–Lieb 부등식](brascamp-lieb-inequality.md)

## 더 알아보기

아직 연결한 문서가 없다.

#analysis #combinatorics #measure_theory
