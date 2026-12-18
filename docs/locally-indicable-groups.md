# 국소적으로 지시 가능한 군

# 개요

**국소적으로 지시 가능한 군(locally indicable group)** 은 항등원만이 아닌 유한생성 부분군이 모두 정수의 덧셈군 $\mathbb Z$ 위로 가는 준동형을 갖는 군이다. Klein 병의 기본군에서 어떤 원소 몇 개를 골라 부분군을 만들어도, 그 부분군의 원소마다 정수를 하나씩 주어 곱을 합으로 바꾸는 규칙이 있고 그 값이 $1$ 을 지난다. 이 조건은 부분군마다 확인할 수 있는 셈이고, Burns–Hale 정리를 거쳐 군에 좌순서가 있다는 것과 군환에 영인자가 없다는 것을 준다.

# 직관

Klein 병의 기본군 $K=\langle a,b\mid bab^{-1}=a^{-1}\rangle$ 에서 $a\mapsto 0$, $b\mapsto 1$ 로 두면 관계 $bab^{-1}=a^{-1}$ 의 좌변은 $1+0-1=0$ 으로, 우변은 $-0=0$ 으로 가서 같으므로, $K$ 에서 $\mathbb Z$ 로 가는 전사 준동형이 있다.

부분군 $\langle a\rangle$ 는 이 준동형으로 모두 $0$ 으로 가서 이 사상으로는 부족하지만, $\langle a\rangle$ 자체가 $\mathbb Z$ 와 같다. 부분군 $\langle a,b^2\rangle$ 에서는 $b^2ab^{-2}=a$ 이므로 두 생성원이 교환하고, $\mathbb Z^2$ 와 같아 첫째 좌표로 $\mathbb Z$ 위에 간다. $K$ 의 유한생성 부분군을 어떻게 골라도 이렇게 $\mathbb Z$ 위로 가는 준동형이 있다.

위수 $2$ 의 군 $\mathbb Z/2$ 에서는 원소 $g$ 가 $2\phi(g)=\phi(g^2)=0$ 을 만족해야 하므로 $\mathbb Z$ 로 가는 준동형이 $0$ 뿐이다. 위수가 유한한 원소가 있는 군은 이 조건을 만족하지 못한다.

# 정의

군 $G$ 의 항등원만이 아닌 유한생성 부분군 $H$ 마다 전사 준동형 $H\to\mathbb Z$ 가 있을 때 $G$ 를 국소적으로 지시 가능한 군이라 한다. 유한생성인 $H$ 에서 이 조건은 아벨화 $H/\lbrack H,H\rbrack$ 가 무한군인 것과 동치다.

직관 절의 $K$ 는 국소적으로 지시 가능하고, $\mathbb Z/2$ 는 아니다. 유한생성 부분군을 보는 조건이므로 국소적으로 지시 가능한 군의 부분군도 국소적으로 지시 가능하다.

# 성질

## 좌순서

> 국소적으로 지시 가능한 군은 [좌순서 군](left-orderable-groups.md)이다.

증명은 Burns–Hale 정리에서 바로 나온다. 이 정리는 항등원만이 아닌 모든 유한생성 부분군이 자명하지 않은 좌순서 군 위로 가는 전사를 가지면 $G$ 가 좌순서 군이라는 것이고, $\mathbb Z$ 는 보통의 대소로 좌순서 군이다.

## 확대에 닫혀 있음

> $N$ 이 $G$ 의 정규부분군이고 $N$ 과 $G/N$ 이 국소적으로 지시 가능하면 $G$ 도 그렇다.

증명은 항등원만이 아닌 유한생성 부분군 $H\le G$ 를 잡는 데서 시작한다. $H$ 를 $G/N$ 으로 보낸 상이 자명하지 않으면 그 상은 $G/N$ 의 유한생성 부분군이므로 $\mathbb Z$ 위로 가고, 합성하면 $H\to\mathbb Z$ 가 전사다. 상이 자명하면 $H\le N$ 이므로 $N$ 의 조건에서 전사가 나온다.

Klein 병 군은 $\langle a\rangle\cong\mathbb Z$ 와 $K/\langle a\rangle\cong\mathbb Z$ 의 확대이므로 이 정리로도 국소적으로 지시 가능하다.

## 예

- 자유군. 자유군의 부분군은 자유군이라는 Nielsen–Schreier 정리(Nielsen–Schreier theorem)로, 항등원만이 아닌 유한생성 부분군은 계수가 $1$ 이상인 자유군이고 생성원 하나를 $1$ 로 보내면 $\mathbb Z$ 위로 간다.
- 꼬임이 없는 멱영군. 유한생성 멱영군의 아벨화가 유한이면 그 군이 유한이므로, 꼬임이 없는 경우 항등원만이 아닌 유한생성 부분군의 아벨화가 무한이다.
- 꼬임이 없는 관계자 하나의 군. 관계자가 하나인 표시를 갖는 꼬임이 없는 군은 국소적으로 지시 가능하다는 것을 Brodskii 와 Howie 가 따로 증명했다[^1].
- 매듭군. 3 차원 구 안의 매듭의 여집합의 기본군은 국소적으로 지시 가능하다[^2].

## 국소적으로 지시 가능하지 않은 좌순서 군

좌순서 군이 국소적으로 지시 가능할 필요는 없다. 다음 군은 [삼각군](triangle-groups.md) $\Delta(2,3,7)$ 을 $\widetilde{\mathrm{SL}(2,\mathbb R)}$ 로 올린 것이다.

$$
\Gamma=\langle a,b,c\mid a^2=b^3=c^7=abc\rangle
$$

$\Gamma$ 는 실직선 위에 순서를 보존하며 충실하게 작용하므로 좌순서 군이다. 아벨화에서는 $2a=3b=7c=a+b+c$ 를 풀면 계수 행렬의 행렬식이 $1$ 이어서 아벨화가 자명하고, $\Gamma$ 자신이 $\mathbb Z$ 위로 가지 못한다. Bergman 이 이 예를 냈다[^3].

# 활용

- 군환의 단위원과 영인자. Higman 은 국소적으로 지시 가능한 군 $G$ 의 군환 $K\lbrack G\rbrack$ 에 영인자가 없고 단위원이 $kg$ 꼴뿐임을 증명했다[^4]. [Kaplansky 추측](kaplansky-conjectures.md)의 영인자 추측과 단위원 추측이 이 군들에서 성립한다.
- 매듭군의 좌순서. 매듭군이 국소적으로 지시 가능하므로 좌순서 정리에서 매듭군이 좌순서 군이고, 그 군환에 영인자가 없다.

[^1]: J. Howie, "On locally indicable groups", *Mathematische Zeitschrift* 180 (1982), 445–461. S. D. Brodskii, "Equations over groups, and groups with one defining relation", *Siberian Mathematical Journal* 25 (1984), 235–251.

[^2]: J. Howie, H. Short, "The band-sum problem", *Journal of the London Mathematical Society* 31 (1985), 571–576.

[^3]: G. M. Bergman, "Right orderable groups that are not locally indicable", *Pacific Journal of Mathematics* 147 (1991), 243–248.

[^4]: G. Higman, "The units of group-rings", *Proceedings of the London Mathematical Society* 46 (1940), 231–248.

# 연관 문서

## 선수지식

- [좌순서 군](left-orderable-groups.md)

## 더 알아보기

아직 연결한 문서가 없다.

#group_theory #algebra #topology
