# 뒤틀린 Chevalley 군

# 개요

**뒤틀린 Chevalley 군(twisted Chevalley group)** 은 [Chevalley 군](chevalley-groups.md)의 원소 가운데, Dynkin 도표의 대칭에서 오는 자기동형과 체의 자기동형을 합친 사상이 움직이지 않는 것들로 만든 군이다. 성분이 $\mathbb F_{q^2}$ 의 원소인 행렬 $A$ 가운데 성분마다 $q$ 제곱한 행렬의 전치가 $A$ 의 역행렬인 것을 모으면 유니터리 군이 된다. 이 군은 Chevalley 군의 목록에 없는 단순군을 주고, 같은 구성을 다른 도표의 대칭에 적용하면 Suzuki 군과 Ree 군이 나온다.

# 직관

성분이 $\mathbb F_{q^2}$ 의 원소이고 행렬식이 $1$ 인 행렬의 군 $\mathrm{SL}(n+1,\mathbb F_{q^2})$ 에는 자기동형이 둘 있다. 하나는 성분마다 $x\mapsto x^q$ 를 적용하는 $A\mapsto\bar A$ 이고, 다른 하나는 $A\mapsto(A^\top)^{-1}$ 이다. 둘째는 Dynkin 도표 $A_n$ 을 좌우로 뒤집는 대칭에서 온다. 단순근 $\varepsilon_i-\varepsilon_{i+1}$ 의 근 부분군 $I+tE_{i,i+1}$ 을 $I-tE_{i+1,i}$ 로 보내고, 반대 순서로 번호를 다시 매기면 $i$ 번째 단순근이 $n+1-i$ 번째로 간다.

첫째의 고정점은 $\mathrm{SL}(n+1,\mathbb F_q)$ 이고, 중심으로 나누면 이미 Chevalley 군이다. 둘을 합친 $\sigma(A)=(\bar A^\top)^{-1}$ 의 고정점은 다음 조건을 만족하는 행렬이다.

$$
\bar A^\top A=I
$$

이것이 [유한체](finite-fields.md) 위의 유니터리 군(unitary group) $\mathrm{SU}(n+1,q)$ 이고, 중심으로 나눈 것을 $\mathrm{PSU}(n+1,q)$ 로 쓴다. $q=2$, $n=1$ 이면 $\mathbb F_4$ 위의 $2\times 2$ 행렬 가운데 이 조건과 행렬식 $1$ 을 만족하는 것은 $6$ 개다.

# 정의

## 뒤틀림

$\Phi$ 는 기약 근계, $G(K)$ 는 그 Chevalley 군이다. $\rho$ 는 단순근을 단순근으로 보내는 Dynkin 도표의 자기동형으로, 위수가 $2$ 나 $3$ 이다. $\theta$ 는 체 $K$ 의 자기동형으로 위수가 $\rho$ 와 같다.

근의 길이가 모두 같으면 $\rho$ 는 $x_\alpha(t)\mapsto x_{\rho(\alpha)}(\pm t)$ 꼴의 자기동형을 준다. 이것과 $x_\alpha(t)\mapsto x_\alpha(\theta(t))$ 를 합친 것을 $\sigma$ 라 한다.

**뒤틀린 Chevalley 군** ${}^kX_n(K)$ 는 양근의 근 부분군들이 생성하는 부분군 $U$ 와 음근의 것 $V$ 에서 $\sigma$ 가 고정하는 원소들이 생성하는 $G(K)$ 의 부분군이다. $k$ 는 $\rho$ 의 위수다. $K=\mathbb F_{q^k}$ 이고 $\theta(t)=t^q$ 이면 ${}^kX_n(q)$ 로 쓴다.

직관 절의 $\sigma$ 는 $\Phi=A_n$, $\rho$ 가 도표의 뒤집기, $\theta(t)=t^q$ 인 경우이고 ${}^2A_n(q)=\mathrm{PSU}(n+1,q)$ 다.

## 근 길이가 다른 경우

$B_2$, $G_2$, $F_4$ 의 Dynkin 도표에는 긴 근과 짧은 근을 맞바꾸는 대칭이 있다. 이 대칭은 표수가 $B_2$, $F_4$ 에서 $2$, $G_2$ 에서 $3$ 일 때만 Chevalley 군의 자기동형을 준다. 이 자기동형의 제곱은 체의 Frobenius $t\mapsto t^p$ 이므로, $\theta^2(t)=t^p$ 인 체 자기동형 $\theta$ 와 합쳐야 위수 $2$ 인 $\sigma$ 가 된다. 유한체 $\mathbb F_{p^{2m+1}}$ 에서 $\theta(t)=t^{p^{m+1}}$ 이 이 조건을 만족한다.

이렇게 얻는 ${}^2B_2(q)$ ($q=2^{2m+1}$) 를 **Suzuki 군(Suzuki group)**, ${}^2G_2(q)$ ($q=3^{2m+1}$) 와 ${}^2F_4(q)$ ($q=2^{2m+1}$) 를 **Ree 군(Ree group)** 이라 한다.

# 성질

## 목록

기약 근계의 Dynkin 도표에 위수 $2$ 나 $3$ 인 대칭이 있는 경우는 다음 표의 것뿐이다[^1].

| 기호 | 도표의 대칭 | 체 | 다른 이름 |
| --- | --- | --- | --- |
| ${}^2A_n(q)$, $n\ge 2$ | 뒤집기 | $\mathbb F_{q^2}$ | 유니터리 군 $\mathrm{PSU}(n+1,q)$ |
| ${}^2D_n(q)$, $n\ge 4$ | 끝의 두 꼭짓점 맞바꾸기 | $\mathbb F_{q^2}$ | 비분해(non-split) 직교군 |
| ${}^3D_4(q)$ | 세 팔의 순환 | $\mathbb F_{q^3}$ | Steinberg triality 군 |
| ${}^2E_6(q)$ | 뒤집기 | $\mathbb F_{q^2}$ | |
| ${}^2B_2(q)$ | 근 길이 교환 | $\mathbb F_{2^{2m+1}}$ | Suzuki 군 |
| ${}^2G_2(q)$ | 근 길이 교환 | $\mathbb F_{3^{2m+1}}$ | Ree 군 |
| ${}^2F_4(q)$ | 근 길이 교환 | $\mathbb F_{2^{2m+1}}$ | Ree 군 |

## 위수

유니터리 군의 위수는 다음 값이다[^1].

$$
\vert\mathrm{PSU}(n,q)\vert=\frac{1}{\gcd(n,q+1)}\thinspace q^{n(n-1)/2}\prod\bigl(q^i-(-1)^i\bigr)
$$

곱은 $i=2,\dots,n$ 에 걸친다. Suzuki 군의 위수는 다음 값이다.

$$
\vert{}^2B_2(q)\vert=q^2(q^2+1)(q-1)
$$

[Chevalley 군](chevalley-groups.md)의 $\mathrm{PSL}(n,q)$ 위수 공식에서 $q$ 를 $-q$ 로 바꾸고 부호를 맞춘 꼴이다. $\mathrm{PSU}(3,3)$ 의 위수는 $27\cdot 8\cdot 28/1=6048$ 이고, ${}^2B_2(8)$ 의 위수는 $64\cdot 65\cdot 7=29120$ 이다.

${}^2B_2(q)$ 의 위수는 $3$ 으로 나누어떨어지지 않는다. $q=2^{2m+1}$ 이면 $q\equiv 2$, $q^2+1\equiv 2$, $q-1\equiv 1 \pmod 3$ 이기 때문이다.

## 단순성

${}^kX_n(q)$ 는 다음 넷을 빼면 단순군이다[^2].

- ${}^2A_2(2)$. 위수 $72$ 이고 가해군이다.
- ${}^2B_2(2)$. 위수 $20$ 이고 가해군이다.
- ${}^2G_2(3)$. 위수 $1512$ 이고, 교환자 부분군이 지수 $3$ 인 $\mathrm{PSL}(2,\mathbb F_8)$ 이다.
- ${}^2F_4(2)$. 교환자 부분군이 지수 $2$ 인 단순군이고, 이것을 Tits 군(Tits group)이라 한다.

증명은 Chevalley 군과 같은 길을 간다. $\sigma$ 의 고정점에서도 Bruhat 분해가 성립하고, 그 [Weyl 군](weyl-groups.md)은 원래 Weyl 군에서 $\rho$ 와 교환하는 원소들이다[^2].

# 활용

- 유한 단순군 분류. [유한 단순군 분류](finite-simple-groups.md)의 Lie 형 군 16 족은 Chevalley 군 9 족($A_n,B_n,C_n,D_n,E_6,E_7,E_8,F_4,G_2$)과 위 목록의 뒤틀린 군 7 족이다.
- 위수가 $3$ 으로 나누어떨어지지 않는 단순군. 비가환 유한 단순군 가운데 위수가 $3$ 의 배수가 아닌 것은 Suzuki 군뿐이다. 이 사실은 분류 정리를 거쳐 증명된다.

[^1]: R. W. Carter, *Simple Groups of Lie Type*, Wiley, 1972, 13–14장. 뒤틀린 군의 구성, 목록, 위수.

[^2]: R. Steinberg, *Lectures on Chevalley Groups*, University Lecture Series 66, American Mathematical Society, 2016, §11. 뒤틀린 군의 Bruhat 분해와 단순성.

# 연관 문서

## 선수지식

- [Chevalley 군](chevalley-groups.md)

## 더 알아보기

아직 연결한 문서가 없다.

#group_theory #algebra #linear_algebra
