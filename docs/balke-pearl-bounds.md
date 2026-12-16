# Balke–Pearl 경계

# 개요

**Balke–Pearl 경계(Balke–Pearl bounds)** 는 배정을 따르지 않는 사람이 있는 무작위 실험에서 치료의 평균 효과가 들어갈 수 있는 가장 좁은 구간이다. 비타민 쿠폰을 무작위로 나눠 주었는데 쿠폰을 받고도 먹지 않는 사람과 쿠폰 없이 먹는 사람이 있으면, 먹은 사람과 먹지 않은 사람의 건강을 비교한 차는 비타민의 효과가 아니다.

쿠폰을 받은 집단과 받지 않은 집단에 같은 부류의 사람이 같은 비율로 있다는 사실만 쓴다. 사람의 부류마다 비율을 미지수로 두고 자료와 맞는 비율을 전부 훑어, 효과의 가장 작은 값과 가장 큰 값을 구한다.

# 직관

쿠폰을 무작위로 나눠 주고 비타민을 먹었는지와 건강한지를 보았다. 각 칸은 그 쿠폰 집단 안의 비율이다.

| 쿠폰 | 먹고 건강 | 먹고 건강하지 않음 | 안 먹고 건강 | 안 먹고 건강하지 않음 |
| --- | --- | --- | --- | --- |
| 없음 | 0.2 | 0 | 0.8 | 0 |
| 받음 | 0.8 | 0 | 0.1 | 0.1 |

[Manski 경계](manski-bounds.md)를 쿠폰 집단마다 구하고 겹치는 부분을 잡는다. 모두가 먹었을 때 건강한 비율은 쿠폰을 받은 집단에서 $0.8$ 을 확인할 수 있고 먹지 않은 $0.2$ 는 모르므로 $\lbrack 0.8,1\rbrack$ 에 든다. 쿠폰이 없는 집단에서는 $\lbrack 0.2,1\rbrack$ 이므로 겹치는 부분은 $\lbrack 0.8,1\rbrack$ 이다.

아무도 먹지 않았을 때 건강한 비율은 쿠폰이 없는 집단에서 $\lbrack 0.8,1\rbrack$, 쿠폰을 받은 집단에서 $\lbrack 0.1,0.9\rbrack$ 이고 겹치는 부분은 $\lbrack 0.8,0.9\rbrack$ 이다. 효과는 두 비율의 차이므로 $\lbrack 0.8-0.9,\thinspace 1-0.8\rbrack=\lbrack -0.1,0.2\rbrack$ 에 든다.

아래 끝 $-0.1$ 이 되려면 모두가 먹었을 때 건강한 비율이 $0.8$ 이어야 하고, 그러려면 쿠폰을 받고도 먹지 않은 $0.2$ 가 먹었다면 전부 건강하지 않아야 한다. 그 가운데 건강하지 않은 $0.1$ 은 쿠폰이 있으면 먹지 않고, 먹지 않으면 건강하지 않은 사람이다. 쿠폰을 무작위로 나눠 주었으므로 같은 사람들이 쿠폰이 없는 집단에도 $0.1$ 있다.

이 사람들이 쿠폰 없이 먹지 않았다면 쿠폰이 없는 집단에서 건강하지 않은 사람으로 보였을 텐데, 그 집단에는 건강하지 않은 사람이 없다. 그래서 이들은 쿠폰이 없으면 먹는 사람이다. 쿠폰이 없는 집단에서 먹은 사람은 전부 건강하므로 이들은 먹으면 건강하다.

모두가 먹었을 때 건강한 비율은 적어도 $0.8+0.1=0.9$ 이고, 효과는 $0.9-0.9=0$ 이상이다. 효과는 $\lbrack 0,0.2\rbrack$ 에 든다. 쿠폰 집단을 따로 본 첫 계산은 두 집단에 같은 사람들이 있다는 사실을 쓰지 않았다. 사람을 부류로 나누고 부류의 비율을 미지수로 두면 이 사실이 등식이 된다.

# 정의

이진 도구변수 $Z$, 이진 치료 $T$, 이진 결과 $Y$ 를 둔다. [국소 평균 처리 효과](local-average-treatment-effect.md) 문서처럼 $T(z)$ 는 $Z=z$ 일 때 받을 치료, $Y(t)$ 는 치료가 $t$ 일 때의 결과다. 네 값의 조 $(T(0),T(1),Y(0),Y(1))$ 을 그 사람의 **반응 유형(response type)** 이라 한다. 순응 부류 넷과 결과 부류 넷을 곱해 반응 유형은 16 가지다.

직관 절의 $0.1$ 은 쿠폰이 없으면 먹고 쿠폰이 있으면 먹지 않는 거스르는 사람이고, $Y(0)=0$, $Y(1)=1$ 인 사람이다. 반응 유형은 $(1,0,0,1)$ 이다.

[도구변수](instrumental-variables.md)의 조건을 $Z$ 가 반응 유형과 독립이라는 것으로 둔다. 반응 유형 $r$ 의 비율을 $q_r$ 이라 하면 관측되는 확률은 $q$ 의 다음 일차식이다.

$$
p_{yt\cdot z}=P(Y=y,T=t\mid Z=z)=\sum q_r
$$

합은 $T_r(z)=t$ 이고 $Y_r(t)=y$ 인 반응 유형 $r$ 에 걸친다. $Z$ 와 반응 유형이 독립이어서 $q$ 는 $z$ 에 따라 달라지지 않는다. 평균 처리 효과도 $q$ 의 다음 일차식이다.

$$
\mathrm{ATE}=\sum q_r\bigl(Y_r(1)-Y_r(0)\bigr)
$$

합은 반응 유형 16 가지에 걸친다.

**Balke–Pearl 경계** 는 이 평균 처리 효과를 목적함수로 둔 두 [선형계획법](linear-programming.md) 문제의 최솟값과 최댓값을 양 끝으로 하는 구간이다. 두 문제의 조건은 모든 $r$ 에서 $q_r\ge 0$ 이고, $q_r$ 를 모두 더하면 $1$ 이며, 여덟 개의 $p_{yt\cdot z}$ 등식이 성립한다는 것이다.

등식 여덟 개는 쿠폰 집단마다 합이 $1$ 이므로 독립인 것이 여섯이고, 합이 $1$ 이라는 조건까지 일곱이다. 미지수는 16 개여서 자료와 맞는 $q$ 가 여럿이고, 효과는 한 값으로 정해지지 않는다.

# 성질

## 닫힌 꼴

$p_{yt\cdot z}$ 를 짧게 적는다. 경계의 아래 끝은 다음 부등식이 정한다[^1].

$$
\mathrm{ATE}\ge\max\left\lbrace\begin{gathered}
p_{11\cdot 1}+p_{00\cdot 0}-1\cr
p_{11\cdot 0}+p_{00\cdot 1}-1\cr
p_{11\cdot 0}-p_{11\cdot 1}-p_{10\cdot 1}-p_{01\cdot 0}-p_{10\cdot 0}\cr
p_{11\cdot 1}-p_{11\cdot 0}-p_{10\cdot 0}-p_{01\cdot 1}-p_{10\cdot 1}\cr
-p_{01\cdot 1}-p_{10\cdot 1}\cr
-p_{01\cdot 0}-p_{10\cdot 0}\cr
p_{00\cdot 1}-p_{01\cdot 1}-p_{10\cdot 1}-p_{01\cdot 0}-p_{00\cdot 0}\cr
p_{00\cdot 0}-p_{01\cdot 0}-p_{10\cdot 0}-p_{01\cdot 1}-p_{00\cdot 1}
\end{gathered}\right\rbrace
$$

위 끝은 다음 부등식이 정한다.

$$
\mathrm{ATE}\le\min\left\lbrace\begin{gathered}
1-p_{01\cdot 1}-p_{10\cdot 0}\cr
1-p_{01\cdot 0}-p_{10\cdot 1}\cr
-p_{01\cdot 0}+p_{01\cdot 1}+p_{00\cdot 1}+p_{11\cdot 0}+p_{00\cdot 0}\cr
-p_{01\cdot 1}+p_{11\cdot 1}+p_{00\cdot 1}+p_{01\cdot 0}+p_{00\cdot 0}\cr
p_{11\cdot 1}+p_{00\cdot 1}\cr
p_{11\cdot 0}+p_{00\cdot 0}\cr
-p_{10\cdot 1}+p_{11\cdot 1}+p_{00\cdot 1}+p_{11\cdot 0}+p_{10\cdot 0}\cr
-p_{10\cdot 0}+p_{11\cdot 0}+p_{00\cdot 0}+p_{11\cdot 1}+p_{10\cdot 1}
\end{gathered}\right\rbrace
$$

직관 절의 자료에서 아래 끝은 일곱째 식 $0.1-0-0.1-0-0=0$ 이 정하고, 위 끝은 첫째 식 $1-0-0.8=0.2$ 가 정한다.

증명은 최소화 문제의 쌍대 문제를 보는 데서 시작한다. 쌍대 문제는 $p$ 를 목적함수의 계수로만 갖고, 쌍대 문제의 가능 영역은 $p$ 와 상관없는 다면체다. 쌍대정리에 따라 최솟값은 그 다면체의 꼭짓점에서 쌍대 목적함수가 갖는 값의 최댓값이고, 꼭짓점마다 쌍대 목적함수는 $p$ 의 일차식이다. Balke 와 Pearl 은 꼭짓점을 전부 구해 중복을 지우고 위의 여덟 식을 얻었다. 최대화 문제도 같다.

## 도구변수 부등식

선형계획에 가능해가 없으면 $Z$ 가 반응 유형과 독립이라는 가정이 자료와 맞지 않는다. 가능해가 있을 필요조건은 다음 **도구변수 부등식(instrumental inequality)** 이다[^2].

$$
\max_t\sum\max_z P(Y=y,T=t\mid Z=z)\le 1
$$

합은 $y$ 에 걸친다. 독립성에서 다음 부등식이 나온다.

$$
P(Y=y,T=t\mid Z=z)=P(T(z)=t,\thinspace Y(t)=y)\le P(Y(t)=y)
$$

오른쪽은 $z$ 와 상관없으므로 $z$ 에 대해 최댓값을 잡고 $y$ 에 대해 더하면, $P(Y(t)=y)$ 를 $y$ 에 대해 더한 값 $1$ 이하다. 모든 변수가 이진이면 이 부등식으로 충분하다[^1].

도구변수의 조건은 자료로 확인할 수 없는 가정이지만, 이 부등식이 깨진 자료는 그 조건을 기각한다. 직관 절의 자료에서 $t=0$ 의 합은 $\max(0,0.1)+\max(0.8,0.1)=0.9$, $t=1$ 의 합은 $0+0.8=0.8$ 로 둘 다 $1$ 이하다.

## 도구변수 아래 Manski 경계와 견주기

직관 절의 첫 계산은 $Z$ 가 $Y(t)$ 의 평균과만 무관하다는 가정에서 나오는 Manski 의 도구변수 경계다. Balke–Pearl 경계는 $Z$ 가 반응 유형 전체와 독립이라는 더 강한 가정을 쓰므로 그 안에 든다. 직관 절에서 $\lbrack -0.1,0.2\rbrack$ 가 $\lbrack 0,0.2\rbrack$ 로 좁아졌다.

## 단조성의 검사

거스르는 사람이 없다는 [국소 평균 처리 효과](local-average-treatment-effect.md) 문서의 단조성을 더하면 자료가 다음 부등식을 만족해야 한다.

$$
\begin{gathered}
P(Y=y,T=1\mid Z=1)\ge P(Y=y,T=1\mid Z=0)\cr
P(Y=y,T=0\mid Z=0)\ge P(Y=y,T=0\mid Z=1)
\end{gathered}
$$

단조성 아래에서는 $T(0)=1$ 이면 $T(1)=1$ 이므로 다음 부등식이 성립한다.

$$
P(T(1)=1,\thinspace Y(1)=y)\ge P(T(0)=1,\thinspace Y(1)=y)
$$

독립성으로 양쪽이 첫 부등식의 두 변이 된다. 둘째 부등식도 같다. 직관 절의 자료는 $P(Y=0,T=0\mid Z=0)=0\lt 0.1$ 이어서 둘째 부등식을 어긴다. 거스르는 사람 $0.1$ 이 있어야만 그 자료를 설명할 수 있다.

# 활용

- 순응하지 않는 임상시험. 배정을 $Z$, 실제 복용을 $T$ 로 두면 Wald 추정량이 주는 순응자의 효과 대신 전체의 평균 효과의 구간이 나온다. Pearl 은 콜레스티라민의 효과를 본 Lipid Research Clinics 시험 자료에 이 경계를 적용했다[^3].
- Mendel 무작위화(Mendelian randomization). 유전 변이를 $Z$ 로 둔 연구에서 도구변수 부등식으로 변이가 도구변수의 조건을 어기는지 검사하고, 효과의 구간을 함께 보고한다[^4].
- 원인의 확률. Tian 과 Pearl 은 같은 반응 유형 선형계획으로, 치료를 받고 회복한 사람이 치료가 없었다면 회복하지 못했을 확률의 경계를 구했다[^5].

[^1]: A. Balke, J. Pearl, "Bounds on treatment effects from studies with imperfect compliance", *Journal of the American Statistical Association* 92 (1997), 1171–1176.
[^2]: J. Pearl, "On the testability of causal models with latent and instrumental variables", *Proceedings of the 11th Conference on Uncertainty in Artificial Intelligence* (1995), 435–443.
[^3]: J. Pearl, *Causality*, 2nd ed., Cambridge University Press, 2009, 8장.
[^4]: S. A. Swanson, M. A. Hernán, M. Miller, J. M. Robins, T. S. Richardson, "Partial identification of the average treatment effect using instrumental variables: review of methods for binary instruments, treatments, and outcomes", *Journal of the American Statistical Association* 113 (2018), 933–947.
[^5]: J. Tian, J. Pearl, "Probabilities of causation: bounds and identification", *Annals of Mathematics and Artificial Intelligence* 28 (2000), 287–313.

# 연관 문서

## 선수지식

- [국소 평균 처리 효과](local-average-treatment-effect.md)
- [Manski 경계](manski-bounds.md)
- [선형계획법](linear-programming.md)

## 더 알아보기

아직 연결한 문서가 없다.

#statistics #probability #optimization
