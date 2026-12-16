# 한계 처리 효과

# 개요

**한계 처리 효과(marginal treatment effect, MTE)** 는 치료를 받을지 말지가 막 갈리는 사람들의 평균 치료 효과를, 그 사람들이 치료를 얼마나 꺼리는지의 함수로 적은 것이다. 비타민을 먹으라는 문자를 한 번, 두 번, 세 번 보내 복용률이 $0.2$, $0.5$, $0.8$ 로 오르면, 문자가 늘 때마다 새로 먹기 시작하는 사람은 앞서 먹은 사람보다 더 꺼리던 사람이다. 복용률에 따라 평균 결과가 오르는 기울기를 재면 각 단계에서 새로 먹은 사람의 효과가 나오고, 그 기울기를 꺼림의 정도에 대한 함수로 모아 여러 평균 효과를 한 식으로 계산한다.

# 직관

[국소 평균 처리 효과](local-average-treatment-effect.md) 문서의 비타민 예를 이어 간다. 사람마다 귀찮음의 정도 $u$ 가 $0$ 과 $1$ 사이에 고르게 퍼져 있고, 복용률이 $p$ 가 되도록 문자를 보내면 귀찮음이 $p$ 이하인 사람이 먹는다. 먹지 않을 때의 건강 점수는 모두 $5$ 이고, 귀찮음이 $u$ 인 사람이 먹으면 점수가 $4-4u$ 오른다.

복용률이 $p$ 일 때 평균 점수는 먹은 사람들의 상승분을 더한 다음 식이다.

$$
E\lbrack Y\mid p\rbrack=5+\int_0^p(4-4u)\thinspace du=5+4p-2p^2
$$

복용률 $0.2$, $0.5$, $0.8$ 에서 평균 점수는 $5.72$, $6.5$, $6.92$ 다. 문자 한 번에서 두 번으로 늘린 단계의 Wald 추정량은 $(6.5-5.72)/0.3=2.6$ 이고, 두 번에서 세 번으로 늘린 단계는 $(6.92-6.5)/0.3=1.4$ 다. 두 값은 각 단계에서 새로 먹은 사람들의 평균 효과이고 서로 다르다.

단계를 잘게 나누면 Wald 추정량은 평균 점수를 복용률로 미분한 값 $4-4p$ 로 간다. 이 값이 귀찮음이 정확히 $p$ 인 사람의 효과이고, 앞의 두 Wald 추정량은 이 함수를 각 구간에서 평균 낸 값이다. 전체 평균 효과는 $0$ 에서 $1$ 까지 평균 낸 $2$ 다.

# 정의

치료 $T$, 잠재 결과 $Y(0)$, $Y(1)$, 도구변수 $Z$ 는 [국소 평균 처리 효과](local-average-treatment-effect.md) 문서의 정의를 쓴다. 도구변수가 두 값보다 많은 값을 가질 수 있다. $P(z)=P(T=1\mid Z=z)$ 를 [성향 점수](propensity-score.md)(propensity score)라 한다.

치료를 받는 규칙이 다음 꼴이라고 놓는다.

$$
T=\mathbf 1\lbrack U_D\le P(Z)\rbrack
$$

$U_D$ 는 $0$ 과 $1$ 사이의 균등분포를 따르고 $Z$ 와 독립인 변수로, 치료를 꺼리는 정도다. 직관 절의 귀찮음 $u$ 가 $U_D$ 다. 다음 값을 **한계 처리 효과** 라 한다.

$$
\mathrm{MTE}(u)=E\lbrack Y(1)-Y(0)\mid U_D=u\rbrack
$$

직관 절에서 $\mathrm{MTE}(u)=4-4u$ 다.

# 성질

## 국소 도구변수 공식

$Z$ 가 $(U_D,Y(0),Y(1))$ 과 독립이면, $P(Z)$ 가 취하는 값의 집합 안의 $p$ 에서 다음 등식이 성립한다[^1].

$$
\mathrm{MTE}(p)=\frac{d}{dp}E\lbrack Y\mid P(Z)=p\rbrack
$$

독립성과 치료 규칙에서 다음 등식이 나온다.

$$
E\lbrack Y\mid P(Z)=p\rbrack=\int_0^p E\lbrack Y(1)\mid U_D=u\rbrack\thinspace du+\int_p^1 E\lbrack Y(0)\mid U_D=u\rbrack\thinspace du
$$

이 식을 $p$ 로 미분하면 위 공식이다. 우변을 **국소 도구변수(local instrumental variable)** 추정량이라 한다.

## 평균 효과의 가중 평균 표현

평균 치료 효과(average treatment effect, ATE), 국소 평균 처리 효과(local average treatment effect, LATE), 치료받은 사람의 평균 효과(average treatment effect on the treated, ATT)는 모두 다음 세 등식처럼 한계 처리 효과의 가중 평균이다[^2].

$$
\begin{gathered}
\mathrm{ATE}=\int_0^1\mathrm{MTE}(u)\thinspace du\cr
\mathrm{LATE}(p',p)=\frac{1}{p-p'}\int_{p'}^{p}\mathrm{MTE}(u)\thinspace du\cr
\mathrm{ATT}=\int_0^1\mathrm{MTE}(u)\thinspace\frac{P(P(Z)\gt u)}{E\lbrack P(Z)\rbrack}\thinspace du
\end{gathered}
$$

$\mathrm{LATE}(p',p)$ 는 성향 점수를 $p'$ 에서 $p$ 로 올렸을 때 새로 치료를 받는 사람들의 평균 효과다. 직관 절의 $2.6$ 은 $\mathrm{LATE}(0.2,0.5)$ 다. ATT 의 가중치는 귀찮음이 $u$ 인 사람이 치료받을 확률에 비례하므로 꺼림이 작은 쪽에 무게가 실린다.

## 식별되는 범위

국소 도구변수 공식은 $P(Z)$ 가 취하는 값에서만 한계 처리 효과를 정한다. 직관 절처럼 성향 점수가 $0.2$ 에서 $0.8$ 사이만 움직이면 ATE 의 적분 가운데 $\lbrack 0,0.2\rbrack$ 과 $\lbrack 0.8,1\rbrack$ 구간을 자료로 정할 수 없다. ATE 를 식별하려면 $P(Z)$ 의 값이 $0$ 과 $1$ 에 얼마든지 가까워야 한다[^2].

## 단조성과 동치인 꼴

이진 도구변수에서 국소 평균 처리 효과 문서의 독립성과 단조성은 정의 절의 꼴 $T=\mathbf 1\lbrack U_D\le P(Z)\rbrack$ 로 치료가 정해진다는 가정과 동치다[^3]. 그래서 한계 처리 효과를 Imbens–Angrist 정리와 같은 가정 위에서 정의할 수 있다.

# 활용

- 정책 효과의 계산. 장학금을 늘려 진학률을 바꾸는 정책처럼 성향 점수의 분포를 바꾸는 정책의 효과를 한계 처리 효과의 가중 평균으로 적는다. 이 값을 정책 관련 처리 효과(policy-relevant treatment effect)라 한다[^2].
- 교육의 수익률. 대학 진학의 한계 처리 효과를 가까운 대학까지의 거리 같은 도구변수로 추정해, 진학 여부가 막 갈리는 학생의 수익률이 이미 진학하는 학생보다 낮다는 결과를 얻었다[^4].
- 도구변수 추정량의 해석. 서로 다른 도구변수가 서로 다른 Wald 추정량을 주면, 각 추정량이 한계 처리 효과를 어느 구간에서 평균 낸 것인지로 차이를 설명한다.

[^1]: J. J. Heckman, E. Vytlacil, "Local instrumental variables and latent variable models for identifying and bounding treatment effects", *Proceedings of the National Academy of Sciences* 96 (1999), 4730–4734.
[^2]: J. J. Heckman, E. Vytlacil, "Structural equations, treatment effects, and econometric policy evaluation", *Econometrica* 73 (2005), 669–738.
[^3]: E. Vytlacil, "Independence, monotonicity, and latent index models: an equivalence result", *Econometrica* 70 (2002), 331–341.
[^4]: P. Carneiro, J. J. Heckman, E. Vytlacil, "Estimating marginal returns to education", *American Economic Review* 101 (2011), 2754–2781.

# 연관 문서

## 선수지식

- [국소 평균 처리 효과](local-average-treatment-effect.md)

## 더 알아보기

아직 연결한 문서가 없다.

#statistics #probability
